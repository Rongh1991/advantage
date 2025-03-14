@extends('layouts.app')

@section('content')
    <div class="container">
        <h2>Editar Barra</h2>

        {{-- Formulario para editar la barra --}}
        <form action="{{ route('bars.update', $bar) }}" method="POST">
            @csrf
            @method('PUT')

            <div class="mb-3">
                <label for="title" class="form-label">Título:</label>
                <input type="text" name="title" id="title" class="form-control" value="{{ old('title', $bar->title) }}" required>
            </div>

            <div class="mb-3">
                <label for="message" class="form-label">Mensaje:</label>
                <textarea name="message" id="message" class="form-control" required>{{ old('message', $bar->message) }}</textarea>
            </div>

            <div class="mb-3">
                <label for="button_text" class="form-label">Texto del Botón:</label>
                <input type="text" name="button_text" id="button_text" class="form-control" value="{{ old('button_text', $bar->button_text) }}">
            </div>

            <div class="mb-3">
                <label for="button_link" class="form-label">Enlace del Botón:</label>
                <input type="url" name="button_link" id="button_link" class="form-control" value="{{ old('button_link', $bar->button_link) }}">
            </div>

            <div class="mb-3">
                <label for="position" class="form-label">Posición:</label>
                <select name="position" id="position" class="form-select">
                    <option value="top" {{ $bar->position == 'top' ? 'selected' : '' }}>Arriba</option>
                    <option value="bottom" {{ $bar->position == 'bottom' ? 'selected' : '' }}>Abajo</option>
                </select>
            </div>


            <div class="mb-3">
                <label for="target" class="form-label">Abrir enlace en:</label>
                <select name="target" id="target" class="form-select">
                    <option value="_self" {{ old('target', $bar->target) == '_self' ? 'selected' : '' }}>Misma pestaña</option>
                    <option value="_blank" {{ old('target', $bar->target) == '_blank' ? 'selected' : '' }}>Abrir en una ventana aparte</option>
                </select>
            </div>
            
            

            <div class="mb-3">
                <label for="background_color" class="form-label">Color de Fondo:</label>
                <input type="color" name="background_color" id="background_color" class="form-control" value="{{ old('background_color', $bar->background_color) }}">
            </div>

            <div class="mb-3">
                <label for="text_color" class="form-label">Color del Texto:</label>
                <input type="color" name="text_color" id="text_color" class="form-control" value="{{ old('text_color', $bar->text_color) }}">
            </div>

            <button type="submit" class="btn btn-success">Actualizar Barra</button>
            <a href="{{ route('dashboard') }}" class="btn btn-secondary">Cancelar</a>
        </form>
    </div>
@endsection
