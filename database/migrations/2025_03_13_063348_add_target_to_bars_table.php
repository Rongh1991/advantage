<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
    {
        Schema::table('bars', function (Blueprint $table) {
            $table->string('target')->default('_self'); // Se agrega el campo con valor por defecto
        });
    }
    
    public function down()
    {
        Schema::table('bars', function (Blueprint $table) {
            $table->dropColumn('target');
        });
    }
    
};
