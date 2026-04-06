<?php

namespace App\Services;

use App\Models\Order;

// SANDBOX_MIDTRANS_SERVER_KEY

// Set your Merchant Server Key
\Midtrans\Config::$serverKey = env('SANDBOX_MIDTRANS_SERVER_KEY');
// Set to Development/Sandbox Environment (default). Set to true for Production Environment (accept real transaction).
\Midtrans\Config::$isProduction = false;
// Set sanitization on (default)
\Midtrans\Config::$isSanitized = true;
// Set 3DS transaction for credit card to true
\Midtrans\Config::$is3ds = true;

\Midtrans\Config::$overrideNotifUrl = env('SANDBOX_MIDTRANS_NOTIFICATION_URL'); // webhook url

class MidtransService
{
    /**
     * Validate payment method is supported for Midtrans
     *
     * @param string $paymentMethod
     * @return bool
     */
    public function validatePaymentMethod($paymentMethod)
    {
        return $paymentMethod === 'online';
    }

    /**
     * Create Midtrans transaction for online payment
     *
     * @param Order $order
     * @param string $paymentMethod
     * @return string payment_url
     */
    public function createTransaction(Order $order, $paymentMethod = 'online')
    {
        // Only create transaction for online payment
        if (!$this->validatePaymentMethod($paymentMethod)) {
            throw new \Exception('Payment method must be "online" to use Midtrans');
        }

        $params = [
            'transaction_details' => [
                'order_id' => $order->order_code,
                'gross_amount' => $order->grand_total
            ],
            'customer_details' => [
                'name' => $order->user->name,
                'email' => $order->user->email,
                'phone' => $order->user->detail->billing_phone
            ],
            'callbacks' => [
                'finish' => env('FRONTEND_URL') . '/payment/success'
            ]
        ];

        $paymentUrl = \Midtrans\Snap::createTransaction($params)->redirect_url;

        return $paymentUrl;
    }
}
