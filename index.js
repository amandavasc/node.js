//Este é o meu arquivo principal

const calc = require('./calc');//importacao 

const resSoma = calc.soma(2,2);
const resSub = calc.sub(6,2);

console.log(`O resultado da soma é ${resSoma}`);
console.log(`O resultado da subtração é ${resSub}`);