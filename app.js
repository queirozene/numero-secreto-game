let listaNumeros = [];
let numeroLimite = 10
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function exibirTextoNaTela(tag, texto){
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
    exibirTextoNaTela('h1', 'Jogo do número secreto!');
    exibirTextoNaTela('p', 'Descubra qual é o número secreto entre 1 e ' + numeroLimite + '! Boa sorte.');
}

exibirMensagemInicial();

function verificarChute() {
    let chute = document.querySelector('input').value;

    if (chute == numeroSecreto) {
        exibirTextoNaTela('h1', 'Você acertou! O número secreto é ' + numeroSecreto);
        let palavraTentativa = tentativas === 1 ? 'tentativa' : 'tentativas';
        let mensagemTentativas = 'Você descobriu o número secreto em ' + tentativas + ' ' + palavraTentativa + '!';
        exibirTextoNaTela('p', mensagemTentativas + ' Clique em "Novo jogo" para jogar novamente.');
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute > numeroSecreto) {
            exibirTextoNaTela('p', 'O número secreto é menor que ' + chute + '. Tente novamente!');
        } 
        else {
            exibirTextoNaTela('p', 'O número secreto é maior que ' + chute + '. Tente novamente!');
        }
        tentativas++;
        limparCampo();
    }
}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeElementosLista = listaNumeros.length;
    if (quantidadeElementosLista >= 3) {
        listaNumeros = [];
    }
    if (listaNumeros.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listaNumeros.push(numeroEscolhido);
        return numeroEscolhido;
    }
}

function limparCampo() {
    chute = document.querySelector('input')
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}