let resposta = document.getElementById('resposta')



function principal(){

    //psi = 20
    //let resposta = 0
    let psi = Number(document.getElementById('psi').value)
    kgfm = 703.07

    calculo = kgfm * psi


    console.log(`A resposta é: ${calculo.toFixed(2)}kgf/m²`)

    resposta.innerHTML = ``
    
    resposta.innerHTML += `${psi}PSI é igual a ${calculo.toFixed(2)}kgf/m²`
}