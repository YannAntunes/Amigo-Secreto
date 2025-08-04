let nomes = [];
let resultado = {};
let sorteioRealizado = false;

function adicionarAmigo() {
    const input = document.getElementById("amigo");
    const nome = input.value.trim();

    if (nome === "") {
        alert("Digite um nome válido.");
        return;
    }

    if (nomes.includes(nome)) {
        alert("Este nome já foi adicionado.");
        return;
    }

    nomes.push(nome);
    input.value = "";
    atualizarLista();
}

function atualizarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    nomes.forEach(nome => {
        const li = document.createElement("li");
        li.textContent = nome;
        lista.appendChild(li);
    });
}

function sortearAmigo() {
    if (nomes.length < 2) {
        alert("Adicione pelo menos dois participantes.");
        return;
    }

    if (sorteioRealizado) {
        alert("O sorteio já foi realizado!");
        return;
    }

    let sorteados = [...nomes];
    resultado = {};

    for (let i = 0; i < nomes.length; i++) {
        const nome = nomes[i];
        let possiveis = sorteados.filter(n => n !== nome);

        if (possiveis.length === 0) {
            // Reinicia sorteio se alguém só puder tirar a si mesmo
            return sortearAmigo();
        }

        const sorteado = possiveis[Math.floor(Math.random() * possiveis.length)];
        resultado[nome] = sorteado;
        sorteados = sorteados.filter(n => n !== sorteado);
    }

    sorteioRealizado = true;
    preencherSeletor();
    document.getElementById("consulta").style.display = "block";
}

function preencherSeletor() {
    const seletor = document.getElementById("seletorNomes");
    seletor.innerHTML = `<option value="">Selecione seu nome</option>`;

    nomes.forEach(nome => {
        const option = document.createElement("option");
        option.value = nome;
        option.textContent = nome;
        seletor.appendChild(option);
    });

    document.getElementById("quemTirou").textContent = "";
}

function mostrarSorteado() {
    const nomeSelecionado = document.getElementById("seletorNomes").value;

    if (nomeSelecionado === "") {
        alert("Selecione seu nome.");
        return;
    }

    const quemFoi = resultado[nomeSelecionado];
    if (quemFoi) {
        document.getElementById("quemTirou").textContent = `Você tirou: ${quemFoi}`;
    } else {
        document.getElementById("quemTirou").textContent = `Esse nome não participou do sorteio.`;
    }
}