<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use Barryvdh\DomPDF\Facade\Pdf;

class OrderController extends Controller
{


public function invoice($order_code)
{
    $order = Order::with('orderItems')
        ->where('order_code', $order_code)
        ->where('user_id', auth()->id())
        ->firstOrFail();

    $pdf = Pdf::loadView('pdf.invoice', compact('order'));

    return $pdf->download("invoice-{$order->order_code}.pdf");
}
    //
    public function index(Request $request)
    {
        try {
            $orderQuery = Order::query();

            $orderQuery->when($request->from_date, function ($query) use ($request) {
                return $query->whereDate('created_at', '>=', $request->from_date);
            });

            $orderQuery->when($request->to_date, function ($query) use ($request) {
                return $query->whereDate('created_at', '<=', $request->to_date);
            });

            $orderQuery->when($request->status, function ($query) use ($request) {
                return $query->where('status', $request->status);
            });

            $orders = $orderQuery->with(['invoice', 'orderItems'])->where('user_id', auth()->user()->id)->paginate(2);

            return $this->sendResponse($orders, 'Orders retrieved successfully');
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error', [], 500);
        }
    }

    public function show($order_code)
    {
        try {
            $order = Order::with(['orderItems', 'invoice', 'user', 'user.detail'])->where('order_code', $order_code)->first();

            if (!$order) {
                return $this->sendError('Order not found', [], 404);
            }

            return $this->sendResponse($order, 'Order retrieved successfully');
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error', [], 500);
        }
    }

    public function uploadPaymentProof(Request $request, $order_code)
    {
        try {
            $request->validate([
                'payment_proof' => 'required|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
            ]);

            $order = Order::with('invoice')->where('order_code', $order_code)->where('user_id', auth()->id())->first();

            if (!$order) {
                return $this->sendError('Order not found', [], 404);
            }

            if (!$order->invoice) {
                return $this->sendError('Invoice not found', [], 404);
            }

            if ($request->hasFile('payment_proof')) {
                $file = $request->file('payment_proof');
                $filename = 'proof_' . $order_code . '_' . time() . '.' . $file->getClientOriginalExtension();
                $path = $file->storeAs('payment_proofs', $filename, 'public');

                $order->invoice->update([
                    'payment_proof' => 'storage/' . $path,
                    'status' => '6' // Waiting Verification
                ]);

                return $this->sendResponse($order->load('invoice'), 'Payment proof uploaded successfully. Waiting for administrator verification.');
            }

            return $this->sendError('No file uploaded', [], 400);
        } catch (\Throwable $th) {
            return $this->sendError('Failed to upload payment proof: ' . $th->getMessage(), [], 500);
        }
    }
}
