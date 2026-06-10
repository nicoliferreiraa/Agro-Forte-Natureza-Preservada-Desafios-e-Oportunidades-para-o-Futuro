function animateCounter(id, target){
    let count = 0;

    const interval = setInterval(() => {

        count++;

        document.getElementById(id).innerText = count + "%";

        if(count >= target){
            clearInterval(interval);
        }

    }, 20);
}

animateCounter("counter1", 95);
animateCounter("counter2", 88);
animateCounter("counter3", 92);

const slider = document.getElementById("slider");
const resultado = document.getElementById("resultado");

slider.addEventListener("input", () => {

    let valor = slider.value;

    if(valor < 35){
        resultado.innerHTML =
        "⚠️ Baixa sustentabilidade. Há risco de impactos ambientais significativos.";
    }
    else if(valor < 70){
        resultado.innerHTML =
        "🌱 Equilíbrio moderado entre produção agrícola e preservação ambiental.";
    }
    else{
        resultado.innerHTML =
        "🌎 Excelente equilíbrio sustentável. Produção eficiente com conservação dos recursos naturais.";
    }

});