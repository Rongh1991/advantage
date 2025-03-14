@extends('layouts.app')

@section('content')
    <h1>Crear Nueva Barra</h1>
    <form action="{{ route('bars.store') }}" method="POST">
        @csrf
        <input type="text" name="title" placeholder="Título" required>
        <textarea name="message" placeholder="Mensaje" required></textarea>
        <input type="text" name="button_text" placeholder="Texto del Botón">
        <input type="url" name="button_link" placeholder="Enlace del Botón">
        <select name="position">
            <option value="top">Arriba</option>
            <option value="bottom">Abajo</option>
        </select>
        <select name="target" id="target" class="form-select">
            <option value="_self" {{ old('target', '_self') == '_self' ? 'selected' : '' }}>Misma pestaña</option>
            <option value="_blank" {{ old('target', '_self') == '_blank' ? 'selected' : '' }}>Abrir en una ventana aparte</option>
        </select>
        
            <input type="color" name="background_color" value="#000000">
        <input type="color" name="text_color" value="#FFFFFF">
        <button type="submit">Guardar</button>
    </form>
@endsection
