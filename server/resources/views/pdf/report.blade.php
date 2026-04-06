<!DOCTYPE html>
<html>

<head>
    <meta charset="utf-8">
    <title>Transaction Report</title>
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
            margin-bottom: 20px;
        }

        th,
        td {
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

    <div class="title">TRANSACTION REPORT</div>

    <div class="box">
        @if ($fromDate && $toDate)
            <p><strong>Period:</strong> {{ $fromDate }} to {{ $toDate }}</p>
        @elseif($fromDate)
            <p><strong>From:</strong> {{ $fromDate }}</p>
        @elseif($toDate)
            <p><strong>To:</strong> {{ $toDate }}</p>
        @else
            <p><strong>All Transactions</strong></p>
        @endif
    </div>

    <table>
        <thead>
            <tr>
                <th>Order Code</th>
                <th>User</th>
                <th>Date</th>
                <th>Status</th>
                <th>Total</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($orders as $order)
                <tr>
                    <td>{{ $order->order_code }}</td>
                    <td>{{ $order->user->name ?? 'N/A' }}</td>
                    <td>{{ $order->created_at->format('Y-m-d') }}</td>
                    <td>{{ $order->status }}</td>
                    <td>Rp {{ number_format($order->grand_total) }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>

    <p class="total">
        Total Revenue: Rp {{ number_format($orders->sum('grand_total')) }}
    </p>

</body>

</html>
