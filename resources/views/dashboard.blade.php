@extends('layouts.app')

@section('content')
    <div class="container">
        <h2>Bienvenido al Dashboard</h2>

        {{-- Mostrar mensaje de suscripción --}}
        @if(auth()->user()->subscribed('default'))
            @php
                $subscription = auth()->user()->subscription('default');
                $stripeSubscription = $subscription->asStripeSubscription();
                $price = $stripeSubscription->items->data[0]->price;
            @endphp

            <div class="alert alert-success">
                ✅ <strong>Estás suscrito a Advantage.</strong>
                <ul>
                    <li><strong>Plan:</strong> {{ ucfirst($subscription->name) }}</li>
                    <li><strong>Precio:</strong> {{ number_format($price->unit_amount / 100, 2) }} {{ strtoupper($price->currency) }}</li>
                    <li><strong>Próximo pago:</strong> {{ \Carbon\Carbon::parse($stripeSubscription->current_period_end)->format('d/m/Y') }}</li>
                    <li><strong>Estado:</strong> {{ ucfirst($stripeSubscription->status) }}</li>
                </ul>
                <form action="{{ route('subscription.cancel') }}" method="POST">
                    @csrf
                    <button type="submit" class="btn btn-danger">Cancelar Suscripción</button>
                </form>
            </div>
        @else
            <div class="alert alert-warning">
                🚀 No tienes una suscripción activa.
                <a href="{{ route('subscription.checkout') }}" class="btn btn-primary">Suscribirse</a>
            </div>
        @endif

        {{-- Sección de Barras --}}
        <div class="mt-4">
            <h3>Mis Barras</h3>

            {{-- Si el usuario tiene barras, las muestra --}}
            @if(auth()->user()->bars->count() > 0)
                <table class="table table-bordered">
                    <thead class="thead-dark">
                        <tr>
                            <th>Título</th>
                            <th>Mensaje</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach(auth()->user()->bars as $bar)
                            <tr>
                                <td>{{ $bar->title }}</td>
                                <td>{{ $bar->message }}</td>
                                <td>
                                    <a href="{{ route('bars.edit', $bar) }}" class="btn btn-warning btn-sm">Editar</a>
                                    <form action="{{ route('bars.destroy', $bar) }}" method="POST" style="display:inline;">
                                        @csrf
                                        @method('DELETE')
                                        <button type="submit" class="btn btn-danger btn-sm" onclick="return confirm('¿Seguro que quieres eliminar esta barra?')">Eliminar</button>
                                    </form>
                                </td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            @else
                <p>No tienes ninguna barra creada.</p>
                <a href="{{ route('bars.create') }}" class="btn btn-success">Crear Nueva Barra</a>
            @endif
        </div>

        {{-- Código de Inserción de Barra para Clientes --}}
        @if(auth()->user()->bars->count() > 0)
        <div class="mt-4">
            <h3>Incrustar en Otro Sitio Web</h3>
            <p>Copia y pega este código en tu sitio web para mostrar las barras:</p>
            <pre><code>&lt;script src="{{ url('/embed/' . auth()->user()->id) }}" async&gt;&lt;/script&gt;</code></pre>
        </div>
        @endif
    </div>
@endsection
