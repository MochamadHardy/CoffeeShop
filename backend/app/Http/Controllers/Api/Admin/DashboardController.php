<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Item;
use App\Models\Order;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    public function index(): JsonResponse
    {
        $today = now()->startOfDay();

        return response()->json([
            'data' => [
                'total_orders' => Order::count(),
                'pending_orders' => Order::whereIn('status', ['pending', 'preparing'])->count(),
                'today_revenue' => (float) Order::where('created_at', '>=', $today)
                    ->where('status', '!=', 'cancelled')
                    ->sum('total_price'),
                'active_items' => Item::where('is_active', true)->count(),
                'recent_orders' => Order::with(['customer', 'orderItems'])
                    ->latest()
                    ->limit(5)
                    ->get(),
            ],
        ]);
    }
}
