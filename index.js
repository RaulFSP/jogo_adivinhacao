let pontucao = 0
let tentativas = 8
let numeroSecreto = geraNumeroAleatorio()
let proximidade = ""
const form = document.getElementById("formulario")
const campoPontuacao = document.getElementById("campoPontuacao")
const campoDica = document.getElementById("campoDicas")
const campoTentativas = document.getElementById("campoTentativas")

campoDica.innerText = "Jogue para gerar um dica!"
campoPontuacao.innerText = pontucao
campoTentativas.innerText = tentativas

form.addEventListener("submit", (e) => {
    e.preventDefault()
    console.log(numeroSecreto)


    const numeroUsuario = e.target.numeroUsuario.value

    if (numeroUsuario == numeroSecreto) {
        aumentarPontos()
        numeroSecreto = geraNumeroAleatorio()
        resetarTentativa()
        campoDica.innerText = "Acertou o número secreto!"
    } else {
        diminuirTentativa()
        gerarFeedback(numeroSecreto,numeroUsuario)
        if(tentativas === 0){
            diminuirPontos()
            campoDica.innerText = `O número era ${numeroSecreto}`
            resetarTentativa()
            numeroSecreto = geraNumeroAleatorio()
            
        }
    }
})


function gerarFeedback(numeroSecreto, numeroUsuario) {
    
    if (numeroSecreto >= 76 && numeroSecreto <= 100) {
        proximidade = "o número está entre 76 e 100"
    } else if (numeroSecreto >= 51 && numeroSecreto <= 75) {
        proximidade = "o número está entre 51 e 75"
    } else if (numeroSecreto >= 26 && numeroSecreto <= 50) {
        proximidade = "o número está entre 26 e 50"
    } else if (numeroSecreto >= 1 && numeroSecreto <= 25) {
        proximidade = "o número está entre 1 e 25"
    }
    if (numeroUsuario > numeroSecreto) {
        campoDica.innerText = `O valor é menor e ${proximidade}`
    }
    if (numeroUsuario < numeroSecreto) {
        campoDica.innerText = `O valor é maior e ${proximidade}`
    }

}

function geraNumeroAleatorio() {
    return Math.floor(Math.random() * 100) + 1
}

function aumentarPontos() {
    pontucao++
    campoPontuacao.innerText = pontucao
}
function diminuirPontos() {
    pontucao--
    campoPontuacao.innerText = pontucao

}
function diminuirTentativa() {
    tentativas--
    campoTentativas.innerText = tentativas
}
function resetarTentativa() {
    tentativas = 8
    campoTentativas.innerText = tentativas
}

