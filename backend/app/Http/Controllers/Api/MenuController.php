<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Item;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MenuController extends Controller
{
    public function categories(): JsonResponse
    {
        $categories = Category::query()
            ->select(['id', 'name', 'slug'])
            ->orderBy('id')
            ->get();

        return response()->json([
            'data' => $categories,
        ]);
    }

    public function items(Request $request): JsonResponse
    {
        $query = Item::query()
            ->with(['category:id,name,slug', 'optionGroups.options'])
            ->where('is_active', true);

        if ($category = $request->query('category')) {
            if ($category !== 'all') {
                $query->whereHas('category', fn ($q) => $q->where('slug', $category));
            }
        }

        if ($request->boolean('featured')) {
            $query->where('is_featured', true);
        }

        if ($search = trim((string) $request->query('search', ''))) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        }

        $items = $query->orderBy('id')->get();

        return response()->json([
            'data' => $items,
        ]);
    }

    public function show(string $slug): JsonResponse
    {
        $item = Item::query()
            ->with(['category:id,name,slug', 'optionGroups.options'])
            ->where('is_active', true)
            ->where(function ($q) use ($slug) {
                $q->where('slug', $slug);
                if (is_numeric($slug)) {
                    $q->orWhere('id', (int) $slug);
                }
            })
            ->firstOrFail();

        return response()->json([
            'data' => $item,
        ]);
    }
}
