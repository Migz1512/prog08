let resposta = document.getElementById('resposta')

function principal(){

    let celcius = Number(document.getElementById('celcius').value)
    let fahrenheit = (celcius * 1.8) + 32

    console.log = (fahrenheit)

    resposta.innerHTML = ``
    resposta.innerHTML += `se ${celcius.toFixed(2)} é a temperatura em C°, em fahrenheit será: ${fahrenheit.toFixed(2)}°F<br>`
}