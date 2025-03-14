<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\SubscriptionController;
use Laravel\Cashier\Http\Controllers\WebhookController;
use App\Http\Controllers\BarController;
use App\Models\Bar;
use Illuminate\Http\Request;
use App\Http\Controllers\EmbedController;


Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

Route::middleware('auth')->group(function () {
    Route::get('/checkout', [SubscriptionController::class, 'checkout'])->name('subscription.checkout');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';


Route::get('/checkout', [SubscriptionController::class, 'checkout'])->name('subscription.checkout');
Route::get('/checkout/success', [SubscriptionController::class, 'success'])->name('subscription.success');
Route::get('/checkout/cancel', [SubscriptionController::class, 'cancel'])->name('subscription.cancel');

Route::get('/dashboard', function () {
    return view('dashboard');
})->middleware(['auth'])->name('dashboard');




Route::post('/stripe/webhook', [WebhookController::class, 'handleWebhook']);

Route::middleware(['auth'])->group(function () {
    Route::resource('bars', BarController::class);
});


Route::get('/embed/{bar}', function (Bar $bar) {
    return response()->view('bars.embed', compact('bar'))->header('Content-Type', 'application/javascript');
})->name('bars.embed');




Route::get('/embed/{user}', [EmbedController::class, 'generateScript'])->name('embed.script');
