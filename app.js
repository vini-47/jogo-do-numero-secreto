let numeroSorteado = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;
exibirMensagemInicial();

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}

function exibirMensagemInicial(){
    exibirTextoNaTela ("h1", "Jogo do número secreto");
    exibirTextoNaTela ("p", 'Escolha um número de 1 a 10');   
}


function verificarChute(){
    let chute = document.querySelector("input").value
    if(chute == numeroSecreto){
        exibirTextoNaTela("h1", "Acertou!");
        let palavraTentativa = tentativas > 1 ? "tentativas" : "tentativa";
        let mensagemTentativa = `Você acertou o número com ${tentativas} ${palavraTentativa}`
        exibirTextoNaTela("p", mensagemTentativa);
        document.getElementById("reiniciar").removeAttribute('disabled');
    }
        else{
            if(chute > numeroSecreto){
                exibirTextoNaTela("p", "O numero é menor");
            }
            else{
                exibirTextoNaTela("p", "O numero é maior");
            }
            tentativas++;
            limparCampo();
        }
    }

function gerarNumeroAleatorio(){
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let qtdElementos = numeroSorteado.length;
    if(qtdElementos == numeroLimite){
        numeroSorteado = [];
    }

    if (numeroSorteado.includes(numeroEscolhido)){
        return gerarNumeroAleatorio();
    }else{
        numeroSorteado.push(numeroEscolhido);
        console.log(numeroSorteado);
        return numeroEscolhido;
    }
}

function limparCampo (){
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo(){
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById("reiniciar").setAttribute("disabled", true);
}