<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Item;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ItemController extends Controller
{
    public function index(): JsonResponse
    {
        $items = Item::with(['category:id,name,slug', 'optionGroups.options'])
            ->latest()
            ->get();

        return response()->json(['data' => $items]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'name' => ['required', 'string', 'max:100'],
            'badge' => ['nullable', 'string', 'max:50'],
            'description' => ['nullable', 'string'],
            'base_price' => ['required', 'numeric', 'min:0'],
            'image' => ['nullable', 'string', 'max:255', 'regex:/^(\/images\/|\/storage\/)/'],
            'image_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048', 'dimensions:max_width=6000,max_height=6000'],
            'serving_label' => ['nullable', 'string', 'max:50'],
            'is_featured' => ['boolean'],
            'is_active' => ['boolean'],
        ]);

        if ($request->hasFile('image_file')) {
            $validated['image'] = $this->processAndStoreImage($request->file('image_file'));
        }
        unset($validated['image_file']);

        $validated['slug'] = Str::slug($validated['name']) . '-' . Str::lower(Str::random(4));
        $validated['created_by'] = $request->user()?->id;

        $item = Item::create($validated);

        return response()->json([
            'message' => 'Menu berhasil ditambahkan.',
            'data' => $item->load('category:id,name,slug'),
        ], 201);
    }

    public function update(Request $request, Item $item): JsonResponse
    {
        $validated = $request->validate([
            'category_id' => ['sometimes', 'integer', 'exists:categories,id'],
            'name' => ['sometimes', 'string', 'max:100'],
            'badge' => ['nullable', 'string', 'max:50'],
            'description' => ['nullable', 'string'],
            'base_price' => ['sometimes', 'numeric', 'min:0'],
            'image' => ['nullable', 'string', 'max:255', 'regex:/^(\/images\/|\/storage\/)/'],
            'image_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048', 'dimensions:max_width=6000,max_height=6000'],
            'serving_label' => ['nullable', 'string', 'max:50'],
            'is_featured' => ['boolean'],
            'is_active' => ['boolean'],
        ]);

        if ($request->hasFile('image_file')) {
            $this->deleteStoredImage($item->image);
            $validated['image'] = $this->processAndStoreImage($request->file('image_file'));
        }
        unset($validated['image_file']);

        $item->update($validated);

        return response()->json([
            'message' => 'Menu berhasil diperbarui.',
            'data' => $item->fresh('category:id,name,slug'),
        ]);
    }

    public function destroy(Item $item): JsonResponse
    {
        $this->deleteStoredImage($item->image);
        $item->delete();

        return response()->json([
            'message' => 'Menu berhasil dihapus.',
        ]);
    }

    private function processAndStoreImage(UploadedFile $file): string
    {
        $raw = file_get_contents($file->getRealPath());
        $source = @imagecreatefromstring($raw);

        if (! $source) {
            abort(422, 'File gambar tidak valid atau rusak.');
        }

        $origWidth = imagesx($source);
        $origHeight = imagesy($source);
        $maxSide = 1000;

        if ($origWidth > $maxSide || $origHeight > $maxSide) {
            $ratio = min($maxSide / $origWidth, $maxSide / $origHeight);
            $newWidth = max(1, (int) round($origWidth * $ratio));
            $newHeight = max(1, (int) round($origHeight * $ratio));
        } else {
            $newWidth = $origWidth;
            $newHeight = $origHeight;
        }

        $canvas = imagecreatetruecolor($newWidth, $newHeight);
        imagealphablending($canvas, false);
        imagesavealpha($canvas, true);
        $transparent = imagecolorallocatealpha($canvas, 0, 0, 0, 127);
        imagefilledrectangle($canvas, 0, 0, $newWidth, $newHeight, $transparent);
        imagecopyresampled($canvas, $source, 0, 0, 0, 0, $newWidth, $newHeight, $origWidth, $origHeight);

        ob_start();
        if (function_exists('imagewebp')) {
            imagewebp($canvas, null, 82);
            $ext = 'webp';
        } else {
            imagejpeg($canvas, null, 85);
            $ext = 'jpg';
        }
        $encoded = ob_get_clean();

        imagedestroy($source);
        imagedestroy($canvas);

        $filename = 'menus/' . Str::random(40) . '.' . $ext;
        Storage::disk('public')->put($filename, $encoded);

        return '/storage/' . $filename;
    }

    private function deleteStoredImage(?string $imagePath): void
    {
        if ($imagePath && str_starts_with($imagePath, '/storage/')) {
            $relative = substr($imagePath, strlen('/storage/'));
            Storage::disk('public')->delete($relative);
        }
    }

    public function categories(): JsonResponse
    {
        return response()->json([
            'data' => Category::withCount('items')->orderBy('id')->get(),
        ]);
    }

    public function storeCategory(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:50'],
        ]);

        $category = Category::create([
            'name' => $validated['name'],
            'slug' => Str::slug($validated['name']),
            'created_by' => $request->user()?->id,
        ]);

        return response()->json([
            'message' => 'Kategori berhasil ditambahkan.',
            'data' => $category,
        ], 201);
    }

    public function destroyCategory(Category $category): JsonResponse
    {
        if ($category->items()->exists()) {
            return response()->json([
                'message' => 'Kategori masih digunakan oleh menu.',
            ], 422);
        }

        $category->delete();

        return response()->json([
            'message' => 'Kategori berhasil dihapus.',
        ]);
    }
}
