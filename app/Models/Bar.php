<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Bar extends Model {
    use HasFactory;

    protected $fillable = [
        'user_id', 'title', 'message', 'button_text', 'button_link',
        'position', 'background_color', 'text_color', 'views', 'clicks', 'target'

    ];

    protected $casts = [
        'rules' => 'array', // Permite manejarlo como un array de reglas en PHP
    ];
    

    public function user(): BelongsTo {
        return $this->belongsTo(User::class);
    }
}
