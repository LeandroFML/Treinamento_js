// iniciando o método construtor

const dataAtual = new Date();
console.log(dataAtual);

//pegando partes do objeto para exibir partes da data
//milisegundos
console.log(dataAtual.getTime());

// dia da semana
console.log(dataAtual.getDay());

//dia do mês
console.log(dataAtual.getDate())
;

//mês atual retorno de 0 a 11
console.log(dataAtual.getMonth()+1);

//ano
console.log(dataAtual.getFullYear());

//hora
console.log(dataAtual.getMinutes());

//minutos
console.log(dataAtual.getMinutes());

console.log(dataAtual.getSeconds());

//ALterar ano
dataAtual.setFullYear(2025);
console.log(`Ano alterado: ${dataAtual.getFullYear()}`);

//ALterar mes
dataAtual.setMonth(11);
console.log(`Mes alterado: ${dataAtual.getMonth()}`);

//ALterar dia do mes
dataAtual.setDate(31);
console.log(`mes alterado: ${dataAtual.getDate()}`);

//alterar horas no mes
dataAtual.setHours(20);
console.log(`Hora alterarda ${dataAtual.getHours()}`);

b

// Exibir data no formato Brasil
const dataPadraoBR = new Intl.DateTimeFormat("pt-br").format(dataAtual);

console.log(dataPadraoBR);













