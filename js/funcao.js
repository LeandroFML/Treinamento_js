function exibirMensagem(){
    //corpo da mensagem
    console.log(`Olá, você acessou nossa página`);
    console.log("=====================");
    console.log("=====================");
    
}

exibirMensagem();


//Parametros
function calcularTotal(preco = 0, quantidade= 0){
    const total = preco * quantidade;
    console.log(`Total da compra R$${total}`);
    
}

calcularTotal(30, 2);

function calcularFrete(valorCompra = 0){
    if(valorCompra >= 200){
        return 0;

    }else{
        return 20;
    }


}

let frete = calcularFrete(150);


console.log(`Valor do frete: ${frete}`);
console.log("=====================");
console.log("=====================");
//====================================
const calcularDesconto = function(preco2, porcentagem){
    const desconto2 = preco2 *(porcentagem/100);
    return desconto2;
}

console.log(`Chamadno a função`);
console.log(`Desconto aplicado: R$ ${calcularDesconto(200, 10)}`);
console.log("=====================");
console.log("=====================");
//====================================

const calcularParcelas = (valor, parcelas) => {
    return valor / parcelas;

};

console.log(`Valor da parcela: ${calcularParcelas(1000, 5)}`);

//====================================
//Função que usa outra função como paramêtro- callback

const calcularTotal = (valor1, operacao1) => {
    const resultado = operacao1(valor1);
    return resultado;
}

const aplicarDesconto = (valor1) => {
    return valor * 0.9;
}

const aplicarMulta = (valor1) => {
    return valor1 * 1.1;
}

const valor = 5800;
console.log(`Valor Inicial = R$ ${valor1}`);

console.log(`Valor com desconto: R$ ${calcularTotal(valor1, aplicarDesconto)}`);

console.log(`Valor com multa: R$ ${calcularTotal(valor1, aplicarMulta)}`);








