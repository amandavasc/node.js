//modulo que encapsula as operações da calculadora

let msg = 'A calculadora está iniciando...'

console.log('$ '+msg);

function soma(a,b){
    return a+b
}

function sub(a,b){
    return a-b
}

function exibirResultado(resultado){
    console.log("O resultado na função é:" +resultado)
}

console.log('$ ' + 'Terminou de carregar o módulo')

module.exports = {
   soma,
    sub
};