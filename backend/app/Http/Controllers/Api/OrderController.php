<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Customer;
use App\Models\Item;
use App\Models\ItemOption;
use App\Models\Order;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class OrderController extends Controller
{
    private const DELIVERY_FEE = 12000;

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'customer_name' => ['required', 'string', 'max:100'],
            'no_telp' => ['required', 'string', 'max:20'],
            'order_type' => ['required', 'in:pickup,delivery'],
            'payment_method' => ['required', 'in:qris,va,cashier'],
            'notes' => ['nullable', 'string'],
            'items' => ['required', 'array', 'min:1'],
            'items.*.item_id' => ['required', 'integer', 'exists:items,id'],
            'items.*.quantity' => ['required', 'integer', 'min:1', 'max:99'],
            'items.*.notes' => ['nullable', 'string'],
            'items.*.option_ids' => ['nullable', 'array'],
            'items.*.option_ids.*' => ['integer', 'exists:item_options,id'],
        ]);

        $order = DB::transaction(function () use ($validated) {
            $customer = Customer::create([
                'name' => $validated['customer_name'],
                'no_telp' => $validated['no_telp'],
            ]);

            $orderNumber = 'DYS-' . strtoupper(Str::random(5));
            while (Order::where('order_number', $orderNumber)->exists()) {
                $orderNumber = 'DYS-' . strtoupper(Str::random(5));
            }

            $order = Order::create([
                'customer_id' => $customer->id,
                'order_number' => $orderNumber,
                'status' => 'pending',
                'order_type' => $validated['order_type'],
                'payment_method' => $validated['payment_method'],
                'payment_status' => 'unpaid',
                'total_price' => 0,
                'notes' => $validated['notes'] ?? null,
            ]);

            $totalPrice = 0;

            foreach ($validated['items'] as $line) {
                $item = Item::where('is_active', true)->findOrFail($line['item_id']);
                $optionIds = $line['option_ids'] ?? [];
                $options = count($optionIds) > 0
                    ? ItemOption::with('optionGroup')->whereIn('id', $optionIds)->get()
                    : collect();

                $extraPrice = $options->sum(fn ($opt) => (float) $opt->additional_price);
                $basePrice = (float) $item->base_price;
                $unitPrice = $basePrice + $extraPrice;
                $subtotal = $unitPrice * $line['quantity'];
                $totalPrice += $subtotal;

                $orderItem = $order->orderItems()->create([
                    'item_id' => $item->id,
                    'item_name' => $item->name,
                    'notes' => $line['notes'] ?? null,
                    'quantity' => $line['quantity'],
                    'base_price' => $basePrice,
                    'unit_price' => $unitPrice,
                    'subtotal' => $subtotal,
                ]);

                foreach ($options as $option) {
                    $orderItem->options()->create([
                        'item_option_id' => $option->id,
                        'option_group_name' => $option->optionGroup->name,
                        'option_name' => $option->name,
                        'additional_price' => $option->additional_price,
                    ]);
                }
            }

            if ($validated['order_type'] === 'delivery') {
                $totalPrice += self::DELIVERY_FEE;
            }

            $order->update(['total_price' => $totalPrice]);

            return $order->load(['customer', 'orderItems.options']);
        });

        return response()->json([
            'message' => 'Pesanan berhasil dibuat.',
            'data' => $order,
        ], 201);
    }

    public function show(string $orderNumber): JsonResponse
    {
        $order = Order::with(['customer', 'orderItems.options'])
            ->where('order_number', $orderNumber)
            ->firstOrFail();

        return response()->json([
            'data' => $order,
        ]);
    }
}
