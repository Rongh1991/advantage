@extends('layouts.app')

@section('content')
    <div class="container">
        <h2>🎉 ¡Pago Exitoso!</h2>
        <p>Tu suscripción ha sido activada correctamente. 🎊</p>
        <a href="{{ route('dashboard') }}" class="btn btn-primary">Ir al Dashboard</a>
    </div>
@endsection
