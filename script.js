const produtos = [
  { id: 1, nome: 'conjunto de saias e blusas', preco: 25000, imagem: 'Fato.jpg', fornecedor: 'Ruth Pedro' },
  { id: 2, nome: 'fato social', preco: 20000, imagem: 'Fato2.jpg', fornecedor: 'Conceição Matábua' },
  { id: 3, nome: 'Saias finas', preco: 20.000, imagem: '2.jpg', fornecedor: 'Ruth Pedro' },
  { id: 4, nome: 'Saias setim', preco: 24.000, imagem: '4.jpg', fornecedor: 'Conceição Matábua' },
  { id: 5, nome: 'Saias setim', preco: 19.000, imagem: '5.jpg', fornecedor: 'Ruth Pedro' },
  { id: 6, nome: 'Produto 5', preco: 18.000, imagem: '6.jpg', fornecedor: 'Conceição Matábua' },
  { id: 7, nome: 'Produto 6', preco: 12.000, imagem: '7.jpg', fornecedor: 'Ruth Pedro' },
  { id: 8, nome: 'Produto 7', preco: 13.000, imagem: '8.jpg', fornecedor: 'Conceição Matábua' },
  { id: 9, nome: 'Produto 8', preco: 15.000, imagem: '10.jpg', fornecedor: 'Ruth Pedro' },
];

let produtosSelecionados = [];

// função para adicionar produtos à lista
function adicionarProdutos() {
  const listaProdutos = document.getElementById('lista-produtos');
  listaProdutos.innerHTML = '';
  produtos.forEach((produto) => {
    const li = document.createElement('li');
    li.classList.add('produto');
    const img = document.createElement('img');
    img.src = produto.imagem;
    img.alt = produto.nome;
    img.addEventListener('click', () => {
      selecionarProduto(produto, li);
    });
    const h3 = document.createElement('h3');
    h3.textContent = produto.nome;
    const p = document.createElement('p');
    p.textContent = `Preço: Kz ${produto.preco.toFixed(2)}`;
    li.appendChild(img);
    li.appendChild(h3);
    li.appendChild(p);
    listaProdutos.appendChild(li);
  });
}

adicionarProdutos();

function selecionarProduto(produto, li) {
  if (produtosSelecionados.includes(produto)) {
    produtosSelecionados = produtosSelecionados.filter((p) => p !== produto);
    li.style.border = 'none';
  } else {
    produtosSelecionados.push(produto);
    li.style.border = '2px solid red';
  }
  atualizarBotaoComprar();
}

function atualizarBotaoComprar() {
  const comprarBtn = document.getElementById('comprar-btn');
  if (produtosSelecionados.length > 0) {
    comprarBtn.style.display = 'block';
    comprarBtn.addEventListener('click', () => {
      comprarProdutos();
    });
  } else {
    comprarBtn.style.display = 'none';
  }
}

function comprarProdutos() {
  let mensagem = 'Olá, gostaria de registrar a compra dos seguintes produtos:\n';
  produtosSelecionados.forEach((produto) => {
    mensagem += `- ${produto.nome} - Preço: Kz ${produto.preco.toFixed(2)}\n`;
  });
  mensagem += `Total: Kz ${produtosSelecionados.reduce((total, produto) => total + produto.preco, 0).toFixed(2)}`;
  const fornecedor = produtosSelecionados[0].fornecedor;
  let telefone;
  if (fornecedor === 'Ruth Pedro') {
    telefone = '925255516';
  } else if (fornecedor === 'Conceição Matábua') {
    telefone = '932948937';
  }
  window.open(`https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`, '_blank');
}

// === ADIÇÕES PARA EFEITO DE BOAS-VINDAS ===
document.addEventListener('DOMContentLoaded', function() {
  // Só mostra se estiver na página de produtos
  if(document.getElementById('lista-produtos')) {
    const boasVindas = document.createElement('div');
    boasVindas.className = 'boas-vindas';
    boasVindas.innerHTML = '<h1>✨ Seja Bem-vindo/a à Nossa Loja! ✨</h1>';
    document.body.appendChild(boasVindas);
    
    setTimeout(() => {
      boasVindas.remove();
    }, 3000);
  }
});

// Melhorar a seleção visual do produto
function selecionarProduto(produto, li) {
  if (produtosSelecionados.includes(produto)) {
    produtosSelecionados = produtosSelecionados.filter((p) => p !== produto);
    li.classList.remove('selecionado');
    li.style.border = '1px solid #da0808';
  } else {
    produtosSelecionados.push(produto);
    li.classList.add('selecionado');
  }
  atualizarBotaoComprar();
}