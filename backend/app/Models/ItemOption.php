<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ItemOption extends Model
{
    protected $fillable = ['option_group_id', 'name', 'additional_price'];

    protected function casts(): array
    {
        return [
            'additional_price' => 'decimal:2',
        ];
    }

    public function optionGroup(): BelongsTo
    {
        return $this->belongsTo(ItemOptionGroup::class, 'option_group_id');
    }
}
