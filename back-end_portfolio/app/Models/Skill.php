<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Skill extends Model
{
    protected $fillable = ['name', 'level', 'category', 'order'];

    // Optional: Cast level to integer
    protected $casts = [
        'level' => 'integer',
        'order' => 'integer',
    ];
}