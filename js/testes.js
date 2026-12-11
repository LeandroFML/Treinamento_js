// Usando console 
console.log('Usando o console');
console.log("Nova mensagem");

// Criando variáveis que mudam com let
let nomeUsuario = "Leandro Francisco";
let logado = true;
let profissao = "Programador";
let salarioUsuario = 2500.00;
let emailUsuario = "leandrofml@gmail.com";

// criando váriaveis constantes que não mudam com const
const DATA_NASCIMENTO = "01/01/1990";

// exibição console
// console.log("Nome do usuário: " + nomeUsuario);
// console.log("Data de nascimento" + DATA_NASCIMENTO);

console.log(`Nome: ${nomeUsuario} `);
console.log(`Data de nascimento ${DATA_NASCIMENTO}`);

// CAIXAS DE DIALOGO

// ALERTA
// alert("Olá usuário");

// // Confirmação
// confirm("Deseja finzalizar a operação? ");

// //pedir dados ao usuário
// prompt("Digite um valor qualquer: ");

// const primeiroValor = Number(prompt('Digite o primeiro valor: '));
// const segundoValor = Number(prompt('Digite o segundo valor: '));
// const resultado = primeiroValor + segundoValor;

// alert(`Resultado: ${primeiroValor} + ${segundoValor} = ${resultado}`);

// OPERADORES ARITIMÉTICOS

const primeiroValor = 100;
const segundoValor = 2;
console.log(`Primeiro valor: ${primeiroValor}`);
console.log(`Segundo Valor: ${segundoValor}`);
let resultado = 0;

resultado = primeiroValor + segundoValor;
console.log(`${primeiroValor} + ${segundoValor} = ${resultado}`);
resultado = primeiroValor - segundoValor;
console.log(`${primeiroValor} - ${segundoValor} = ${resultado}`);
resultado = primeiroValor * segundoValor;
console.log(`${primeiroValor} * ${segundoValor} = ${resultado}`);
resultado = primeiroValor / segundoValor;
console.log(`${primeiroValor} / ${segundoValor} = ${resultado}`);


// MOD
resultado = primeiroValor % segundoValor;
console.log(`${primeiroValor} % ${segundoValor} = ${resultado}`);

// Potencia
resultado = primeiroValor ** segundoValor;
console.log(`${primeiroValor} ** ${segundoValor} = ${resultado}`);


// OPERADORES relacionais

console.log("Operadores Relacionais");

let Valor1 = 100;
let Valor2 = 200;

console.log(`Primeiro Valor: ${Valor1}`);
console.log(`Segundo Valor: ${Valor2}`);

resultado = Valor1 > Valor2;
console.log(`${Valor1} > ${Valor2} = ${resultado}`);
resultado = Valor1 >= Valor2;
console.log(`${Valor1} >= ${Valor2} = ${resultado}`);
resultado = Valor1 < Valor2;
console.log(`${Valor1} < ${Valor2} = ${resultado}`);
resultado = Valor1 <= Valor2;
console.log(`${Valor1} <= ${Valor2} = ${resultado}`);
resultado = Valor1 == Valor2;
console.log(`${Valor1} == ${Valor2} = ${resultado}`);
resultado = Valor1 != Valor2;
console.log(`${Valor1} != ${Valor2} = ${resultado}`);

Valor1 = 10;
Valor2 = "10";

// FORMA ERRADA de igualdade
resultado = Valor1 == Valor2;
console.log(`${Valor1} == ${Valor2} = ${resultado}`);

//FORMA CERTA COM ===
resultado = Valor1 === Valor2;
console.log(`${Valor1} === ${Valor2} = ${resultado}`);

// OPERADORES LÓGICOS
console.log("Operadores lógicos");

let primeiroNumero = 10;
let segundoNumero = 20;
let = resultado;

console.log(`Primeiro número = ${primeiroNumero}`);
console.log(`Segundo número = ${segundoNumero}`);

// Operador OU(||) = BASTA UMA RESPOSTA VERDADEIRA
resultado = (primeiroNumero > segundoNumero) || (segundoNumero > 5);
console.log(resultado);

// Operador E(&&) = TODAS AS RESPOSTAS PRECISAM SER VERDADEIRAS
resultado = (primeiroNumero < segundoNumero) && (segundoNumero > 5);
console.log(resultado);

// Operador NÃO(!) = NEGAÇÃO DAS RESPOSTAS
resultado = !(primeiroNumero < segundoNumero) && (segundoNumero > 5);
console.log(resultado);

// OPERADORES DE ATRIBUIÇÃO
let valor = 10;
console.log(`Valor: ${valor}`);

// Soma
valor+=5;
console.log(`Valor: ${valor}`);

// Subtração
valor-=5;
console.log(`Valor: ${valor}`);

// Multiplicação
valor*=5;
console.log(`Valor: ${valor}`);

// Divisão
valor/=5;
console.log(`Valor: ${valor}`);

// MOD
valor%=5;
console.log(`Valor: ${valor}`);















