<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up() {
        Schema::create('bars', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('title');
            $table->text('message');
            $table->string('button_text')->nullable();
            $table->string('button_link')->nullable();
            $table->string('position')->default('top');
            $table->string('background_color')->default('#000');
            $table->string('text_color')->default('#fff');
            $table->integer('views')->default(0);
            $table->integer('clicks')->default(0);
            $table->timestamps();
        });
    }

    public function down() {
        Schema::dropIfExists('bars');
    }
};
