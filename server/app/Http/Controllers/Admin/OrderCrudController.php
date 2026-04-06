<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

use App\Models\Order;
use App\Models\Invoice;
class OrderCrudController extends Controller
{
    //
    public function index(Request $request)
    {
        $orderQuery = Order::query();
        $orderQuery->when($request->search, function ($query, $search) {
            $query->where('order_code', 'LIKE', '%' . $search . '%')
                ->orWhere('status', 'LIKE', '%' . $search . '%');
        });

        $orders = $orderQuery->with('user')->paginate(5);
        return Inertia::render("Admin/Orders/Index", [
            'orders' => $orders
        ]);
    }


    public function edit($id)
    {
        $order = Order::with(['user', 'user.detail', 'orderItems.product', 'invoice'])->find($id);

        return Inertia::render('Admin/Orders/Edit', [
            'order' => $order
        ]);
    }

    public function checkExpiredPayment(Request $request, $invoiceId)
    {
        $invoice = Invoice::find($invoiceId);

        $currentTime = time();

        if ($currentTime <= $invoice->expired_at) {
            session()->flash('success', 'Redirecting to payment page...');
            return response()->json(['success' => true]);
        }

        $invoice->fill(['status' => '3']);
        $invoice->save();
        DB::table('orders')->where('id', $invoice->order_id)->update(['status' => '6']);

        return response()->json(['success' => false]);
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'resi_code' => 'nullable|max:20',
            'status' => 'required|string',
            'payment_verified' => 'nullable|boolean'
        ]);

        $order = Order::with(['orderItems', 'orderItems.product', 'invoice'])->find($id);

        $status = $request->status;

        DB::beginTransaction();

        try {
            // For manual payment verification
            if ($order->isManualPayment() && $request->payment_verified) {
                $order->invoice()->update(['status' => '2']); // Mark as PAID
                $order->fill(['payment_verified_at' => now()]);
            }

            if ($status == '4' && $request->resi_code == null) {
                return redirect()->back()->withErrors(['resi_code' => 'Resi code is required']);
            }

            // Stock reduction now happens at checkout via Order::reduceStock()
            // This is kept for backward compatibility with old orders
            if ($status == '4') {
                if (!$order->has_reduced_stock) {
                    $order->reduceStock();
                    $order->fill(['has_reduced_stock' => true]);
                }
            }

            $order->fill(['resi_code' => $request->resi_code, 'status' => $status]);
            $order->save();

            session()->flash('success', 'Order updated successfully');

            DB::commit();

            return redirect()->route('dashboard.orders.edit', $id);
        } catch (\Throwable $th) {
            DB::rollBack();

            return redirect()->route('dashboard.orders.edit', $id)->with('error', 'Failed to update order: ' . $th->getMessage());
        }
    }

    public function report(Request $request)
    {
        $fromDate = $request->get('from_date');
        $toDate = $request->get('to_date');

        $query = Order::with(['user', 'orderItems']);

        if ($fromDate) {
            $query->whereDate('created_at', '>=', $fromDate);
        }

        if ($toDate) {
            $query->whereDate('created_at', '<=', $toDate);
        }

        $orders = $query->get();

        $pdf = Pdf::loadView('pdf.report', compact('orders', 'fromDate', 'toDate'));

        return $pdf->download('transaction_report.pdf');
    }
}
