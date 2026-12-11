const minhaString= "JS, a linguagem da Internet!"
console.log(minhaString);
console.log(minhaString[10]);


// tamanho da string
console.log(minhaString.length);

// maisculas
console.log(minhaString.toLocaleUpperCase());

// minusculas
console.log(minhaString.toLowerCase());

//charAT() - busca o caracter correspondente (assim como o incial)
console.log(minhaString.charAt(20));

// Verificar se encontra algum valor
console.log(minhaString.indexOf("a"));

const string1 = 'abc';

const string2 = 'def';

const string3 = 'ghi';

// concatenar strings
console.log(string1.concat(string2).concat(string3));

let todasStrings = (string1.concat(string2).concat(string3));
console.log(todasStrings);

console.log(minhaString);
//substituir caracter = APENAS UM(Primeiro encontrado)
console.log(minhaString.replace('a', '@'));
//substituir caracter = todos do caracter escolhido
console.log(minhaString.replaceAll('a', '@'));

// pegando uma parte da string
console.log(minhaString.substring(5));


// Criando nova string com parte de outra string
let novaString = minhaString.slice(11,38);
console.log(novaString);


// converter em string
console.log(typeof minhaString);
console.log(minhaString.split(""));

//retirar espaços no inicio e no fim da string - usar quando pedir informação ao usuário
let semEspaço = '        oi, tudo bem?'
console.log(semEspaço);
console.log(semEspaço.trim());

//buscar algo na String - retorno true(se encontrar) / false(se não encontrar)

console.log(minhaString.includes('S'));

// procurar do inicio - se começa com a string
console.log(minhaString.startsWith('JS'));

// procurar do fim - se termina com a string
console.log(minhaString.endsWith('JS'));











