//Declarar um objeto
const produto = {
    nome: "Notebook",
    preco: 5500,
    estoque: 25,
    exibirProduto: function(){
        console.log(`Produto: ${this.nome} preço: R$ ${this.preco} Edtoque: ${this.estoque}`);
        
    }

}

const cliente = {
    nome: "Eu mesmo",
    email: "eumesmo@gmail.com",
    idade: 28,
    exibirCliente: function(){
        console.log(`Cliente: ${this.nome} - Email: ${this.email} - Idade: ${this.idade}`);
        
    }
}

const pedido = {
    id: 987654,
    produto: "Tablet",
    quantidade: 2
}

//exibindo propriedades
console.log(`Produto: ${produto.nome}`);
console.log(`Cliente: ${cliente.nome}`);
console.log(`Pedido: ${pedido.id}`);


