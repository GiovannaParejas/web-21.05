const produto = {
    //chave: valor, -> caracteristica: valor;
    nome: 'Mouse Gamer',
    preco: 89.99,
    categotia: 'Informática'
}

console.log(produto);
console.log(produto.nome);

//lista - array
//uma lista guarda informações em indices
const nomes = ['Bruce', 'Laura', 'Giovanna']

console.log(nomes[3])

const produtos = [
    {
        nome: 'Teclado semimecanico',
        preco:199.99,
        categoria: 'informática'
    },
        {
        nome: 'cadeira semimecanico',
        preco:199.99,
        categoria: 'moveis'
    },
        {
        nome: 'Teclado',
        preco:199.99,
        categoria: 'informática'
    }
]

produtos.forEach((produto) => {
    console.log(`${produto.nome} - R$ ${produto.preco.toFixed(2)}`);
})

//dom

// const listaProdutos = document.createElement('div');
// const listaProdutos = document.addEventListener('click', () => {});
const listaProdutos = document.getElementById('lista-produtos');
// const listaProdutos = document.getElementsByClassName('classe');
// const listaProdutos = document.querySelector('p #lista-produtos .class');
// const listaProdutos = document.getElementsByTagName('div');

produtos.forEach((produto) => {
    listaProdutos.innerHTML += `
    <div class='card'>
        <h2>${produto.nome}</h2>
        <p><strong>Preço: R$ ${produto.preco}</strong></p>
        <p><strong>Categoria: ${produto.categoria}</strong></p>
    </div>
    `
})
