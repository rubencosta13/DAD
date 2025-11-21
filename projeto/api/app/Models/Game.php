<?php

namespace App\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\Model;

class Game extends Model
{
    public function player1(): HasOne
    {
        return $this->hasOne(User::class, 'id', 'player1_id');
    }

    protected $fillable = [
        'player1_id',
        'player2_id',
        'winner_id',
        'type',
        'status',
        'began_at',
        'ended_at',
        'total_time',
        'player1_moves',
        'player2_moves',
    ];
}
