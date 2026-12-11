let preco =1200;
let desconto = 0;
let = valorFnal = 0;

if(preco <= 1000){
    desconto = 5;

}else if (preco <=3000){
    desconto = 15;
}else if (preco <=5000){
    desconto = 25;
}else{
    desconto = 30;
}

let valordesconto = (preco * desconto) / 100;

valorFnal = preco - valordesconto;
console.log(`Valor inicial da compra ${preco}`);
console.log(`Desconto: ${desconto}%`);
console.log(`Valor desconto ${valordesconto}`);
console.log(`Valor final ${valorFnal}`);


//SWITCH CASE

// Sortear um número para a exibição de um produto dentro do case
const codigo = Math.ceil(Math.random()*6);
console.log(codigo);

let produto;
let categoria;
let preco2;

switch (codigo) {
    case 1:
        produto = 'Notebook';
        categoria = "Informática";
        preco = 8500.12;
        break;
    case 2:
        produto = 'Video Game';
        categoria = "Informática";
        preco = 8500.12;
        break;
    case 3:
        produto = 'Celular';
        categoria = "Informática";
        preco = 8500.12;
        break;
    case 4:
        produto = 'Mouse';
        categoria = "Informática";
        preco = 8500.12;
        break;
    case 5:
        produto = 'Teclado';
        categoria = "Informática";
        preco = 8500.12;
        break;

    default:
        produto = 'Drone';
        categoria = "Informática";
        preco = 8500.12;
        break;
}


console.log(`Código sorteado ${codigo}`);
console.log(`Nome produto: ${produto}`);
console.log(`Categoria do produto: ${categoria}`);
console.log(`Preço: ${preco}`);







