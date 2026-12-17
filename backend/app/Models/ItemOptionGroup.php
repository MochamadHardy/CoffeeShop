<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ItemOptionGroup extends Model
{
    protected $fillable = ['item_id', 'name', 'min_select', 'max_select'];

    public function item(): BelongsTo
    {
        return $this->belongsTo(Item::class);
    }

    public function options(): HasMany
    {
        return $this->hasMany(ItemOption::class, 'option_group_id');
    }
}
