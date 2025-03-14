@extends('layouts.app')

@section('content')
    <h1>Estadísticas de Barras</h1>
    {!! $chart->render() !!}
@endsection
