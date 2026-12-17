<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Order::with(['customer', 'orderItems.options'])->latest();

        if ($status = $request->query('status')) {
            if ($status !== 'all') {
                $query->where('status', $status);
            }
        }

        return response()->json([
            'data' => $query->paginate(20),
        ]);
    }

    public function show(Order $order): JsonResponse
    {
        return response()->json([
            'data' => $order->load(['customer', 'orderItems.options']),
        ]);
    }

    public function updateStatus(Request $request, Order $order): JsonResponse
    {
        $validated = $request->validate([
            'status' => ['sometimes', 'in:pending,preparing,ready,completed,cancelled'],
            'payment_status' => ['sometimes', 'in:unpaid,paid,failed'],
        ]);

        $order->update($validated);

        return response()->json([
            'message' => 'Status pesanan diperbarui.',
            'data' => $order->fresh(['customer', 'orderItems.options']),
        ]);
    }
}
