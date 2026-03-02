let produtos = JSON.parse(localStorage.getItem("produtos")) || [];
let vendas = JSON.parse(localStorage.getItem("vendas")) || [];
let carrinho = [];
let totalAtual = 0;
let numeroNota = Number(localStorage.getItem("numeroNota")) || 1;
let caixaAberto = false;
let valorCaixa = 0;

function login(){
    let login = document.getElementById("loginInput").value;
    let senha = document.getElementById("senhaInput").value;

    if(login==="viveiro" && senha==="2020"){
        document.getElementById("loginBox").classList.add("hidden");
        document.getElementById("sistema").classList.remove("hidden");
        atualizarProdutos();
        atualizarHistorico();
    }else{
        document.getElementById("loginMsg").innerText="Login ou senha incorretos!";
    }
}

function abrir(sec){
    ["venda","produtos","historico","caixa"].forEach(id=>{
        document.getElementById(id).classList.add("hidden");
    });
    document.getElementById(sec).classList.remove("hidden");
}

function adicionarProduto(){
    let nome = document.getElementById("nomeProduto").value.trim();
    let estoque = parseInt(document.getElementById("estoqueProduto").value);
    let preco = parseFloat(document.getElementById("precoProduto").value);

    if(!nome || isNaN(estoque) || isNaN(preco)){
        alert("Preencha corretamente!");
        return;
    }

    produtos.push({nome, estoque, preco});
    salvarProdutos();
    atualizarProdutos();

    document.getElementById("nomeProduto").value="";
    document.getElementById("estoqueProduto").value="";
    document.getElementById("precoProduto").value="";
}

function atualizarProdutos(){
    let lista = document.getElementById("listaProdutos");
    lista.innerHTML="";

    produtos.forEach((p,index)=>{
        lista.innerHTML+=`
        <li>
            ${p.nome} | Estoque: ${p.estoque} | R$ ${p.preco.toFixed(2)}
            <button onclick="adicionarEstoque(${index})">+</button>
        </li>`;
    });
}

function adicionarEstoque(index){
    let qtd = prompt("Quantas unidades deseja adicionar?");
    qtd = parseInt(qtd);

    if(isNaN(qtd) || qtd<=0){
        alert("Quantidade inválida!");
        return;
    }

    produtos[index].estoque += qtd;
    salvarProdutos();
    atualizarProdutos();
}

function salvarProdutos(){
    localStorage.setItem("produtos", JSON.stringify(produtos));
}

function adicionarItem(){
    let nome = document.getElementById("produtoPesquisa").value.trim();
    let qtd = parseInt(document.getElementById("quantidade").value);

    let prod = produtos.find(p=>p.nome===nome);

    if(!prod || isNaN(qtd) || qtd<=0){
        alert("Erro na venda!");
        return;
    }

    if(qtd>prod.estoque){
        alert("Estoque insuficiente!");
        return;
    }

    let totalItem = qtd * prod.preco;

    carrinho.push({nome, quantidade:qtd, valor:totalItem});
    totalAtual+=totalItem;
    prod.estoque-=qtd;

    salvarProdutos();
    atualizarProdutos();
    atualizarLista();

    document.getElementById("produtoPesquisa").value="";
    document.getElementById("quantidade").value="";
}

function atualizarLista(){
    let lista = document.getElementById("lista");
    lista.innerHTML="";
    carrinho.forEach(item=>{
        lista.innerHTML+=`<li>${item.nome} | Qtd: ${item.quantidade} | R$ ${item.valor.toFixed(2)}</li>`;
    });
    document.getElementById("total").innerText=totalAtual.toFixed(2);
}

function finalizarVenda(){
    if(carrinho.length===0){ alert("Venda vazia!"); return; }

    let venda={
        numero:"NF-"+String(numeroNota).padStart(4,"0"),
        data:new Date().toLocaleString("pt-BR"),
        total:totalAtual
    };

    vendas.push(venda);
    localStorage.setItem("vendas",JSON.stringify(vendas));

    numeroNota++;
    localStorage.setItem("numeroNota",numeroNota);

    carrinho=[];
    totalAtual=0;
    atualizarLista();
    atualizarHistorico();

    alert("Venda finalizada!");
}

function atualizarHistorico(){
    let lista=document.getElementById("listaHistorico");
    lista.innerHTML="";
    vendas.forEach(v=>{
        lista.innerHTML+=`<li>${v.numero} - ${v.data} - R$ ${v.total.toFixed(2)}</li>`;
    });
}

function abrirCaixa(){
    let valor=parseFloat(document.getElementById("valorInicial").value);
    if(isNaN(valor)){ alert("Informe valor inicial"); return;}
    caixaAberto=true;
    valorCaixa=valor;
    document.getElementById("caixaInfo").innerText="Caixa aberto: R$ "+valor.toFixed(2);
}

function fecharCaixa(){
    caixaAberto=false;
    document.getElementById("caixaInfo").innerText="Caixa fechado em "+new Date().toLocaleString("pt-BR");
}

function sair(){ location.reload(); }