<?php

namespace Tests\Feature;

use App\Models\Item;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class CoffeeShopApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(DatabaseSeeder::class);
    }

    public function test_public_can_fetch_categories_and_active_items(): void
    {
        $this->getJson('/api/categories')
            ->assertOk()
            ->assertJsonCount(3, 'data');

        $this->getJson('/api/items')
            ->assertOk()
            ->assertJsonCount(8, 'data');
    }

    public function test_customer_can_create_and_track_order(): void
    {
        $item = Item::with('optionGroups.options')->where('slug', 'cafe-latte')->firstOrFail();
        $largeOption = $item->optionGroups
            ->firstWhere('name', 'Ukuran Gelas')
            ->options
            ->firstWhere('name', 'Large (16 oz)');

        $response = $this->postJson('/api/orders', [
            'customer_name' => 'Budi Santoso',
            'no_telp' => '081234567890',
            'order_type' => 'delivery',
            'payment_method' => 'qris',
            'notes' => 'Antar ke lobi',
            'items' => [
                [
                    'item_id' => $item->id,
                    'quantity' => 2,
                    'option_ids' => [$largeOption->id],
                ],
            ],
        ]);

        // Cafe Latte (32000) + Large (5000) = 37000 * 2 + 12000 delivery = 86000
        $response->assertCreated()
            ->assertJsonPath('data.total_price', '86000.00');

        $orderNumber = $response->json('data.order_number');

        $this->getJson("/api/orders/{$orderNumber}")
            ->assertOk()
            ->assertJsonPath('data.status', 'pending')
            ->assertJsonPath('data.customer.name', 'Budi Santoso');
    }

    public function test_admin_can_login_and_manage_items(): void
    {
        $loginResponse = $this->postJson('/api/admin/login', [
            'email' => 'admin@dyslowkan.id',
            'password' => 'password123',
        ]);

        $loginResponse->assertOk()
            ->assertJsonPath('user.role', 'admin')
            ->assertJsonStructure(['token', 'user']);

        $admin = User::where('email', 'admin@dyslowkan.id')->firstOrFail();
        Sanctum::actingAs($admin);

        $this->getJson('/api/admin/dashboard')->assertOk();
        $this->getJson('/api/admin/items')->assertOk();
    }

    public function test_barista_can_access_orders_but_cannot_manage_menus(): void
    {
        $barista = User::where('email', 'barista@dyslowkan.id')->firstOrFail();
        Sanctum::actingAs($barista);

        $this->getJson('/api/admin/dashboard')->assertOk();
        $this->getJson('/api/admin/orders')->assertOk();

        // Menu & category management is restricted to admin
        $this->getJson('/api/admin/items')->assertForbidden();
        $this->postJson('/api/admin/categories', ['name' => 'Test'])->assertForbidden();
    }
}
