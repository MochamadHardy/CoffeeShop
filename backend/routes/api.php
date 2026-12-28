<?php

use App\Http\Controllers\Api\Admin\AuthController;
use App\Http\Controllers\Api\Admin\DashboardController;
use App\Http\Controllers\Api\Admin\ItemController as AdminItemController;
use App\Http\Controllers\Api\Admin\ItemOptionController as AdminItemOptionController;
use App\Http\Controllers\Api\Admin\OrderController as AdminOrderController;
use App\Http\Controllers\Api\MenuController;
use App\Http\Controllers\Api\OrderController;
use Illuminate\Support\Facades\Route;

// Public routes
Route::get('/categories', [MenuController::class, 'categories']);
Route::get('/items', [MenuController::class, 'items']);
Route::get('/items/{slug}', [MenuController::class, 'show']);
Route::post('/orders', [OrderController::class, 'store']);
Route::get('/orders/{orderNumber}', [OrderController::class, 'show']);

// Admin auth
Route::post('/admin/login', [AuthController::class, 'login']);

// Protected admin & barista routes
Route::prefix('admin')->middleware(['auth:sanctum', 'role:admin,barista'])->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/dashboard', [DashboardController::class, 'index']);

    Route::get('/orders', [AdminOrderController::class, 'index']);
    Route::get('/orders/{order}', [AdminOrderController::class, 'show']);
    Route::patch('/orders/{order}/status', [AdminOrderController::class, 'updateStatus']);

    // Admin-only menu, category & option management
    Route::middleware('role:admin')->group(function () {
        Route::get('/items', [AdminItemController::class, 'index']);
        Route::post('/items', [AdminItemController::class, 'store']);
        Route::put('/items/{item}', [AdminItemController::class, 'update']);
        Route::delete('/items/{item}', [AdminItemController::class, 'destroy']);

        Route::post('/items/{item}/option-groups', [AdminItemOptionController::class, 'storeGroup']);
        Route::delete('/option-groups/{group}', [AdminItemOptionController::class, 'destroyGroup']);
        Route::post('/option-groups/{group}/options', [AdminItemOptionController::class, 'storeOption']);
        Route::delete('/options/{option}', [AdminItemOptionController::class, 'destroyOption']);

        Route::get('/categories', [AdminItemController::class, 'categories']);
        Route::post('/categories', [AdminItemController::class, 'storeCategory']);
        Route::delete('/categories/{category}', [AdminItemController::class, 'destroyCategory']);
    });
});
