<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Invoice</title>
    <style>
        body {
            font-family: sans-serif;
            font-size: 12px;
        }
        .title {
            font-size: 18px;
            font-weight: bold;
            margin-bottom: 10px;
        }
        .box {
            margin-bottom: 15px;
        }
        table {
            width: 100%;
            border-collapse: collapse;
        }
        th, td {
            border: 1px solid #ddd;
            padding: 6px;
            text-align: left;
        }
        .total {
            text-align: right;
            font-size: 14px;
            font-weight: bold;
        }
    </style>
</head>
<body>

    <div class="title">INVOICE</div>

    <div class="box">
        <p><strong>Order Code:</strong> {{ $order->order_code }}</p>
        <p><strong>Date:</strong> {{ $order->order_date }}</p>
    </div>

    <table>
        <thead>
            <tr>
                <th>Product</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Subtotal</th>
            </tr>
        </thead>
        <tbody>
            @foreach($order->orderItems as $item)
            <tr>
                <td>{{ $item->product_title }}</td>
                <td>{{ $item->qty }}</td>
                <td>Rp {{ number_format($item->price) }}</td>
                <td>Rp {{ number_format($item->price * $item->qty) }}</td>
            </tr>
            @endforeach
        </tbody>
    </table>

    <p class="total">
        Total: Rp {{ number_format($order->grand_total) }}
    </p>

</body>
</html>
