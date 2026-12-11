//FOR

let totalSoma = 0;
let numerosSorteados;
//criar o loop - sortear 100 números e somar
for(let i = 0; i <= 99; i++){
    // sorteando os números
    numerosSorteados = Math.ceil(Math.random()*100);

    //somatória dos números sorteados
    totalSoma+=numerosSorteados;

   //exibir os números sorteados 
    console.log(numerosSorteados);
    

}

console.log(`Total da somatória: ${totalSoma}`);

console.log("---------------------------");

//WHILE

// Sortear 10 números pares

let totalsorteados = 0;

for(let i = 0; i <= 10; i++){
    let numeroSorteado = Math.ceil(Math.random()*100);
    totalsorteados++;
    while(numeroSorteado % 2 !== 0){
        numeroSorteado = Math.ceil(Math.random()*100);
        totalsorteados++;
    }

    console.log(`Número sorteado: ${numeroSorteado}`);
        
}

console.log(`Total de números sorteados ${totalsorteados}`);

