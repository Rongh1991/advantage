@extends('layouts.app')

@section('content')
    <h1>Mis Barras</h1>
    <a href="{{ route('bars.create') }}" class="btn btn-primary">Crear Barra</a>
    <ul>
        @foreach($bars as $bar)
            <li>{{ $bar->title }} - 
                <a href="{{ route('bars.edit', $bar) }}">Editar</a> | 
                <form action="{{ route('bars.destroy', $bar) }}" method="POST" style="display:inline;">
                    @csrf @method('DELETE')
                    <button type="submit">Eliminar</button>
                </form>
            </li>
        @endforeach
    </ul>
@endsection
