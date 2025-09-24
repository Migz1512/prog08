
let resposta = document.getElementById('resposta')
function principal(){

    let tempMaxima = Number(document.getElementById('tempMaxima').value)
    let tensaoArduino = Number(document.getElementById('tensaoArduino').value)
    let tempSensor = Number(document.getElementById('tempSensor').value)

    let resArduino = (tensaoArduino * tempSensor) / tempMaxima

    console.log(`O valor da tensão no Arduíno é: ${resArduino.toFixed(2)} V`)
    console.log(`Para uma temperatura de ${tempSensor}`)

    resposta.innerHTML = ``
    resposta.innerHTML += `O valor da tensão no Arduíno é ${resArduino.toFixed(2)} <br>`
    resposta.innerHTml += `Para uma temperatura de ${tempSensor} °C`

}
