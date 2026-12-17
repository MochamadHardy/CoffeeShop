<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Item;
use App\Models\User;
use Illuminate\Database\Seeder;

class MenuSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::where('email', 'admin@dyslowkan.id')->first();
        $createdBy = $admin?->id;

        $categories = [
            'kopi' => Category::firstOrCreate(
                ['slug' => 'kopi'],
                ['name' => 'Kopi Spesialti', 'created_by' => $createdBy]
            ),
            'beverage' => Category::firstOrCreate(
                ['slug' => 'beverage'],
                ['name' => 'Non-Coffee Beverage', 'created_by' => $createdBy]
            ),
            'makanan' => Category::firstOrCreate(
                ['slug' => 'makanan'],
                ['name' => 'Makanan & Pastri', 'created_by' => $createdBy]
            ),
        ];

        $items = [
            [
                'slug' => 'americano',
                'category_slug' => 'kopi',
                'name' => 'Americano',
                'badge' => 'Espresso Base',
                'description' => 'Double shot Arabika Gayo dengan air mineral, rasa bersih dan aroma cokelat panggang.',
                'base_price' => 26000,
                'image' => '/images/americano.jpg',
                'serving_label' => 'Hot / Ice',
                'is_featured' => true,
                'customizable' => true,
            ],
            [
                'slug' => 'cafe-latte',
                'category_slug' => 'kopi',
                'name' => 'Cafe Latte',
                'badge' => 'Best Seller',
                'description' => 'Espresso lembut dipadukan dengan susu segar bertekstur halus dan manis alami karamel.',
                'base_price' => 32000,
                'image' => '/images/cafe-latte.jpg',
                'serving_label' => 'Hot / Ice',
                'is_featured' => true,
                'customizable' => true,
            ],
            [
                'slug' => 'v60-single-origin',
                'category_slug' => 'kopi',
                'name' => 'V60 Single Origin',
                'badge' => 'Manual Brew',
                'description' => 'Seduhan tangan biji Flores Manggarai dengan catatan rasa melati, jeruk, dan madu.',
                'base_price' => 35000,
                'image' => '/images/v60-single-origin.jpg',
                'serving_label' => 'Hot / Japanese Ice',
                'is_featured' => true,
                'customizable' => true,
            ],
            [
                'slug' => 'matcha-oat-latte',
                'category_slug' => 'beverage',
                'name' => 'Matcha Oat Latte',
                'badge' => 'Non-Coffee',
                'description' => 'Bubuk matcha Uji Jepang dikocok segar bersama susu oat creamy yang seimbang.',
                'base_price' => 36000,
                'image' => '/images/matcha-oat-latte.jpg',
                'serving_label' => 'Hot / Ice',
                'is_featured' => true,
                'customizable' => true,
            ],
            [
                'slug' => 'belgian-dark-chocolate',
                'category_slug' => 'beverage',
                'name' => 'Belgian Dark Chocolate',
                'badge' => 'Non-Coffee',
                'description' => 'Cokelat hitam 70% pekat dilelehkan bersama susu hangat, tanpa pemanis buatan.',
                'base_price' => 34000,
                'image' => '/images/belgian-dark-chocolate.jpg',
                'serving_label' => 'Hot / Ice',
                'is_featured' => true,
                'customizable' => true,
            ],
            [
                'slug' => 'lychee-yuzu-tea',
                'category_slug' => 'beverage',
                'name' => 'Lychee Yuzu Tea',
                'badge' => 'Refresher',
                'description' => 'Seduhan teh hijau melati dingin dengan perasan yuzu segar dan buah leci utuh.',
                'base_price' => 30000,
                'image' => '/images/lychee-yuzu-tea.jpg',
                'serving_label' => 'Ice Only',
                'is_featured' => true,
                'customizable' => true,
            ],
            [
                'slug' => 'butter-croissant',
                'category_slug' => 'makanan',
                'name' => 'Butter Croissant',
                'badge' => 'Freshly Baked',
                'description' => 'Lapisan pastry renyah dengan mentega Prancis beraroma gurih, disajikan hangat.',
                'base_price' => 28000,
                'image' => '/images/butter-croissant.jpg',
                'serving_label' => 'Disajikan Hangat',
                'is_featured' => true,
                'customizable' => false,
            ],
            [
                'slug' => 'smoked-beef-brioche',
                'category_slug' => 'makanan',
                'name' => 'Smoked Beef Brioche',
                'badge' => 'Savory Bites',
                'description' => 'Roti brioche panggang berisi daging asap, keju leleh, dan saus mustard madu.',
                'base_price' => 45000,
                'image' => '/images/smoked-beef-brioche.jpg',
                'serving_label' => 'Porsi Mengenyangkan',
                'is_featured' => true,
                'customizable' => false,
            ],
        ];

        $defaultGroups = [
            'Suhu' => [
                ['name' => 'Hot', 'additional_price' => 0],
                ['name' => 'Ice', 'additional_price' => 0],
            ],
            'Ukuran Gelas' => [
                ['name' => 'Regular (12 oz)', 'additional_price' => 0],
                ['name' => 'Large (16 oz)', 'additional_price' => 5000],
            ],
            'Pilihan Susu' => [
                ['name' => 'Fresh Milk', 'additional_price' => 0],
                ['name' => 'Oat Milk', 'additional_price' => 8000],
                ['name' => 'Almond Milk', 'additional_price' => 8000],
            ],
            'Tingkat Gula' => [
                ['name' => 'Normal Sugar', 'additional_price' => 0],
                ['name' => 'Less Sugar', 'additional_price' => 0],
                ['name' => 'No Sugar', 'additional_price' => 0],
            ],
        ];

        foreach ($items as $data) {
            $customizable = $data['customizable'];
            $categoryId = $categories[$data['category_slug']]->id;

            $item = Item::updateOrCreate(
                ['slug' => $data['slug']],
                [
                    'category_id' => $categoryId,
                    'name' => $data['name'],
                    'badge' => $data['badge'],
                    'description' => $data['description'],
                    'base_price' => $data['base_price'],
                    'image' => $data['image'],
                    'serving_label' => $data['serving_label'],
                    'is_featured' => $data['is_featured'],
                    'is_active' => true,
                    'created_by' => $createdBy,
                ]
            );

            if ($customizable && $item->optionGroups()->count() === 0) {
                foreach ($defaultGroups as $groupName => $options) {
                    $group = $item->optionGroups()->create([
                        'name' => $groupName,
                        'min_select' => 1,
                        'max_select' => 1,
                    ]);

                    foreach ($options as $option) {
                        $group->options()->create($option);
                    }
                }
            }
        }
    }
}
