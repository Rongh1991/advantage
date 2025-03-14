<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Laravel\Cashier\Cashier;

class SubscriptionController extends Controller
{
    /**
     * Redirige al usuario a la página de pago en Stripe.
     */
    public function checkout(Request $request)
    {
        $user = auth()->user();

        // Asegúrate de reemplazar 'price_1Nxxxxx' con el ID de tu producto en Stripe
        $session = $user->newSubscription('default', 'price_1R1jwXJkpstsPhvGR9hnIwpQ')
                        ->checkout([
                            'success_url' => route('subscription.success'),
                            'cancel_url' => route('subscription.cancel'),
                        ]);

        return redirect($session->url);
    }

    /**
     * Muestra la vista de éxito después del pago.
     */
    public function success()
{
    return view('subscription.success');
}

    /**
     * Muestra la vista de cancelación si el usuario no completó el pago.
     */
    public function cancel()
    {
        return view('subscription.cancel'); // Crea una vista en resources/views/subscription/cancel.blade.php
    }

    /**
     * Cancela la suscripción del usuario.
     */
    public function cancelSubscription(Request $request)
    {
        $user = auth()->user();

        if ($user->subscribed('default')) {
            $user->subscription('default')->cancel();
        }

        return redirect()->route('dashboard')->with('status', 'Suscripción cancelada.');
    }
}
