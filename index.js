let produtos = [];

function adicionarProduto() {
    // Captura de valores
    const nome = document.getElementById('nome').value;
    const categoria = document.getElementById('categoria').value;
    const preco = parseFloat(document.getElementById('preco').value);
    const estoque = parseInt(document.getElementById('estoque').value);
    const descricao = document.getElementById('descricao').value;

    // Validação de segurança
    if (!nome || isNaN(preco) || isNaN(estoque)) {
        alert("Preencha os campos obrigatórios corretamente!");
        return;
    }

    // Criação do objeto (Model)
    const novoProduto = {
        id: Date.now(),
        nome,
        categoria,
        preco,
        estoque,
        descricao
    };

    produtos.push(novoProduto);
    renderizarProdutos(produtos);
    limparCampos();
}

function renderizarProdutos(lista) {
    const containerLista = document.getElementById('lista-produtos');
    containerLista.innerHTML = '';

    lista.forEach(p => {
        const item = document.createElement('li');
        item.className = 'produto-item';
        item.innerHTML = `
            <div>
                <strong>${p.nome}</strong> <span style="color: #666;">(${p.categoria})</span><br>
                <small>${p.descricao}</small><br>
                <span>R$ ${p.preco.toFixed(2)} | Estoque: ${p.estoque} un.</span>
            </div>
            <button class="btn-excluir" onclick="excluirProduto(${p.id})">Excluir</button>
        `;
        containerLista.appendChild(item);
    });

    atualizarTotalGeral();
}

function excluirProduto(id) {
    // Remove o item que tem o id clicado
    produtos = produtos.filter(p => p.id !== id);
    renderizarProdutos(produtos);
}

function buscarProdutos() {
    const termo = document.getElementById('inputBusca').value.toLowerCase();
    // Filtra produtos cujo nome contenha o termo digitado
    const filtrados = produtos.filter(p => p.nome.toLowerCase().includes(termo));
    renderizarProdutos(filtrados);
}

function atualizarTotalGeral() {
    // Soma o (preço * quantidade) de cada item no array
    const total = produtos.reduce((acumulador, p) => acumulador + (p.preco * p.estoque), 0);
    document.getElementById('valor-total').innerText = `R$ ${total.toFixed(2)}`;
}

function limparCampos() {
    const ids = ['nome', 'categoria', 'preco', 'estoque', 'descricao'];
    ids.forEach(id => document.getElementById(id).value = '');
}