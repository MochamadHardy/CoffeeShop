<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Item;
use App\Models\ItemOption;
use App\Models\ItemOptionGroup;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ItemOptionController extends Controller
{
    public function storeGroup(Request $request, Item $item): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:50'],
            'min_select' => ['nullable', 'integer', 'min:0', 'max:10'],
            'max_select' => ['nullable', 'integer', 'min:1', 'max:10'],
        ]);

        $group = $item->optionGroups()->create([
            'name' => $validated['name'],
            'min_select' => $validated['min_select'] ?? 1,
            'max_select' => $validated['max_select'] ?? 1,
        ]);

        return response()->json([
            'message' => 'Grup opsi berhasil ditambahkan.',
            'data' => $group->load('options'),
        ], 201);
    }

    public function destroyGroup(ItemOptionGroup $group): JsonResponse
    {
        $group->delete();

        return response()->json([
            'message' => 'Grup opsi berhasil dihapus.',
        ]);
    }

    public function storeOption(Request $request, ItemOptionGroup $group): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:50'],
            'additional_price' => ['nullable', 'numeric', 'min:0'],
        ]);

        $option = $group->options()->create([
            'name' => $validated['name'],
            'additional_price' => $validated['additional_price'] ?? 0,
        ]);

        return response()->json([
            'message' => 'Opsi berhasil ditambahkan.',
            'data' => $option,
        ], 201);
    }

    public function destroyOption(ItemOption $option): JsonResponse
    {
        $option->delete();

        return response()->json([
            'message' => 'Opsi berhasil dihapus.',
        ]);
    }
}
