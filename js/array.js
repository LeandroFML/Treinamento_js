//método construtor
const pessoas = new Array("Eu", "Tu", "Nós", "Vós", "Eles");
console.log(pessoas);

//Forma correta

const carrinho = ["Notebook", "Mouse", "Teclado", "Headset", "Monitor"];

console.log(carrinho);
console.table(carrinho)//exibir em formato de tabela

console.log(carrinho[2]);

//alterando valores
carrinho[3] = "Tablet";
console.log(carrinho);
//adicionar no inicio
carrinho.unshift("Celular");
console.table(carrinho)
//apagar primeiro valor
carrinho.shift();
console.table(carrinho);
//adicionar no fim
carrinho.push("Celular");
console.table(carrinho)
//excluir o ultimo valor
carrinho.pop();
console.table(carrinho);

//Copiar os indices 0 e 1 para um novo array

const copiaArray = carrinho.slice(0,2)
;
console.log(copiaArray);

//remover itens do array
const itemRemovido = carrinho.splice(0,2);
console.table(itemRemovido)
console.table(carrinho)

//Inserir em qualquer parte
carrinho.splice(2,0, "Teclado", "Tablet");
console.table(carrinho);

//Ordenar o array
carrinho.sort();
console.table(carrinho)

//inverter o array
carrinho.reverse();
console.table(carrinho);

//verificar se existe o valor correspondente
console.log(`Existe o mouse no array = ${carrinho.includes("Teclado")}`);

//verificar o indice de um conteudo(aonde esta dentro do array)
console.log(`Índice do mouse = ${carrinho.indexOf("Monitor")}`);


//=========

const precos = [3000, 150, 250, 1500, 5800, 2600, 400, 6900];
console.table(precos);

//filter = filtre valores maiores que 250

const precosFiltrados = precos.filter(preco => preco >= 2500);
console.table(precosFiltrados);

//map = aplicar um desconto de 10% a todos os valores
//map é aplicado em todos elementos no array

const precosComDescontos = precos.map(preco => preco * 0.9);
console.table(precosComDescontos);


//reduce = somar todos elementos do array

let totalSoma = precos.reduce((acumulador, precos) => acumulador + precos, 0);
console.log(`Total da soma dos preços: ${totalSoma}`);

//iteração array
let carrinho1 = ["Notebook", "Mouse", "Teclado", "Headset", "Monitor"];
console.log(carrinho1);

//percorrer com for
for(let i = 0; i < carrinho1.length; i++){
    console.log(`${carrinho1[i]}`);
    
}
console.log("========================");


// Percorrer com o for in
for(let indice in carrinho1){
    console.log(`Indice: ${indice} Produto: ${carrinho1[indice]}`);
    
}
console.log("========================");

//percorrer com for of
for(let produto of carrinho1){
    console.log(`Produto: ${produto}`);
    
}
console.log("========================");

//percorrer co foreach
carrinho1.forEach((produto,indice) => {
    console.log(`Produto: ${produto}`);
    
})




