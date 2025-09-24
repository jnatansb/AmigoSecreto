//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
// Array para armazenar os nomes
let amigos = [];

function adicionarAmigo() {
    const input = document.getElementById("amigo");
    const nome = input.value.trim();

    if (nome === "") {
        alert("Por favor, insira um nome válido.");
        return;
    }

    // Adiciona o nome ao array
    amigos.push(nome);

    // Atualiza a lista na tela
    atualizarLista();

    // Limpa o campo de entrada
    input.value = "";
}

function atualizarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = ""; // limpa a lista antes de recriar

    amigos.forEach((amigo) => {
        const li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
    });
}


function sortearAmigo() {
    if (amigos.length === 0) {
        alert("Adicione pelo menos um nome antes de sortear.");
        return;
    }

    // Sorteia um índice aleatório
    const indiceSorteado = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indiceSorteado];

    // Exibe o resultado
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = ""; // limpa antes de mostrar o novo resultado

    const li = document.createElement("li");
    li.textContent = `🎉 O amigo secreto sorteado foi: ${amigoSorteado}`;
    resultado.appendChild(li);
}


function resetarLista() {
    amigos = []; // esvazia o array

    // limpa a lista de amigos na tela
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    // limpa o resultado do sorteio
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = "";

    alert("A lista foi resetada. Você pode adicionar novos nomes!");
}

function sortearAmigo() {
    if (amigos.length === 0) {
        alert("Adicione pelo menos um nome antes de sortear.");
        return;
    }

    // Sorteia um índice aleatório
    const indiceSorteado = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indiceSorteado];

    // Exibe o resultado na lista de resultados
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = ""; // limpa antes de mostrar novo resultado

    const li = document.createElement("li");
    li.textContent = `🎉 O amigo secreto sorteado foi: ${amigoSorteado}`;
    resultado.appendChild(li);
}
