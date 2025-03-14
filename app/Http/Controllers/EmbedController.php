<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Response;

class EmbedController extends Controller
{
    public function generateScript(User $user)
    {
        // Obtener todas las barras activas del usuario
        $bars = $user->bars()->get();

        // Generar el script dinámico
        $script = "document.addEventListener('DOMContentLoaded', function() {\n";

        foreach ($bars as $bar) {
            $script .= $this->generateBarScript($bar);
        }

        $script .= "});\n";

        // Devolver el script como JS
        return response($script, 200)->header('Content-Type', 'application/javascript');
    }

    private function generateBarScript($bar)
    {
        // Extraer reglas
        $rules = json_decode($bar->rules, true) ?? [];

        // Generar validación de reglas en JavaScript
        $ruleCheck = $this->generateRuleCheck($rules);

        return <<<JS
            if ($ruleCheck) {
                var barContainer = document.createElement("div");
                barContainer.style.position = "fixed";
                barContainer.style.{$bar->position} = "0";
                barContainer.style.left = "0";
                barContainer.style.width = "100%";
                barContainer.style.background = "{$bar->background_color}";
                barContainer.style.color = "{$bar->text_color}";
                barContainer.style.padding = "10px";
                barContainer.style.textAlign = "center";
                barContainer.style.zIndex = "9999";

                var barText = document.createElement("span");
                barText.innerHTML = "{$bar->message}";
                barContainer.appendChild(barText);

                if ("{$bar->button_text}" && "{$bar->button_link}") {
                    var barButton = document.createElement("a");
                    barButton.innerHTML = "{$bar->button_text}";
                    barButton.href = "{$bar->button_link}";
                    barButton.target = "{$bar->target}";
                    barButton.style.background = "#fff";
                    barButton.style.color = "#000";
                    barButton.style.padding = "5px 10px";
                    barButton.style.marginLeft = "10px";
                    barButton.style.textDecoration = "none";
                    barButton.style.borderRadius = "5px";

                    barContainer.appendChild(barButton);
                }

                document.body.appendChild(barContainer);
            }
        JS;
    }

    private function generateRuleCheck($rules)
    {
        $checks = [];

        foreach ($rules as $rule) {
            if ($rule['type'] === 'url_contains') {
                $checks[] = "window.location.href.includes('{$rule['value']}')";
            } elseif ($rule['type'] === 'page_path_contains') {
                $checks[] = "window.location.pathname.includes('{$rule['value']}')";
            }
        }

        return empty($checks) ? 'true' : implode(' || ', $checks);
    }
}