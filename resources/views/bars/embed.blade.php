var barContainer = document.createElement("div");
barContainer.style.position = "fixed";
barContainer.style.{{ $bar->position }} = "0";
barContainer.style.left = "0";
barContainer.style.width = "100%";
barContainer.style.background = "{{ $bar->background_color }}";
barContainer.style.color = "{{ $bar->text_color }}";
barContainer.style.padding = "10px";
barContainer.style.textAlign = "center";
barContainer.style.zIndex = "9999";

var barText = document.createElement("span");
barText.innerHTML = "{{ $bar->message }}";

barContainer.appendChild(barText);

@if($bar->button_text && $bar->button_link)
    var barButton = document.createElement("a");
    barButton.innerHTML = "{{ $bar->button_text }}";
    barButton.href = "{{ $bar->button_link }}";
    barButton.target = "{{ $bar->target }}"; // Aquí se aplica _self o _blank
    barButton.style.background = "#fff";
    barButton.style.color = "#000";
    barButton.style.padding = "5px 10px";
    barButton.style.marginLeft = "10px";
    barButton.style.textDecoration = "none";
    barButton.style.borderRadius = "5px";

    barContainer.appendChild(barButton);
@endif

document.body.appendChild(barContainer);
