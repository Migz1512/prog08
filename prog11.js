let resposta = document.getElementById('resposta')

function principal(){

    let fahrenheit = Number(document.getElementById(`fahrenheit`).value)

    let celcius = (fahrenheit - 32) / 1.8

    console.log = (celcius)

    resposta.innerHTML = ``
    resposta.innerHTML += `${fahrenheit}°F são ${celcius}C°`
}