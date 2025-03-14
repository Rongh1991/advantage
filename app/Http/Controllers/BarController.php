<?php

namespace App\Http\Controllers;

use App\Models\Bar;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use ConsoleTVs\Charts\Facades\Charts;

class BarController extends Controller {
    public function index() {
        $bars = Auth::user()->bars;
        return view('bars.index', compact('bars'));
    }

    public function create() {
        return view('bars.create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'message' => 'required|string',
            'button_text' => 'nullable|string|max:255',
            'button_link' => 'nullable|url',
            'position' => 'required|in:top,bottom',
            'background_color' => 'required|string',
            'text_color' => 'required|string',
            'target' => 'required|in:_self,_blank' // Asegurar que se valida correctamente
        ]);

        auth()->user()->bars()->create($request->all()); // Usar $request->all() para mayor eficiencia

        return redirect()->route('dashboard')->with('success', 'Barra creada con éxito.');
    }

    public function edit(Bar $bar) {
        return view('bars.edit', compact('bar'));
    }

    public function update(Request $request, Bar $bar)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'message' => 'required|string',
            'button_text' => 'nullable|string|max:255',
            'button_link' => 'nullable|url',
            'position' => 'required|in:top,bottom',
            'background_color' => 'required|string',
            'text_color' => 'required|string',
            'target' => 'required|in:_self,_blank'
        ]);

        $bar->update($request->all()); // Usar $request->all() para mayor eficiencia

        return redirect()->route('dashboard')->with('success', 'Barra actualizada con éxito.');
    }

    public function destroy(Bar $bar) {
        $bar->delete();
        return redirect()->route('bars.index')->with('success', 'Barra eliminada.');
    }

    public function statistics() {
        $bars = Auth::user()->bars;
        $chart = Charts::database($bars, 'bar', 'highcharts')
                    ->title("Vistas de Barras")
                    ->elementLabel("Vistas")
                    ->dimensions(1000, 500)
                    ->responsive(true)
                    ->groupBy('title');

        return view('bars.statistics', compact('chart'));
    }
}
