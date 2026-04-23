function obterTarefas() {
    return JSON.parse(localStorage.getItem("tarefas")) || [];
}

function salvarTarefas(tarefas) {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function adicionarTarefa() {
    const input = document.getElementById("tarefaInput");
    const texto = input.value.trim();

    if (texto === "") {
        alert("Digite uma tarefa!");
        return;
    }

    const tarefas = obterTarefas();
    tarefas.push(texto);
    salvarTarefas(tarefas);

    input.value = "";
    listarTarefas();
}

function listarTarefas() {
    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    const tarefas = obterTarefas();

    tarefas.forEach((tarefa, index) => {
        const li = document.createElement("li");

        li.textContent = tarefa;

        const btn = document.createElement("button");
        btn.textContent = "Remover";
        btn.classList.add("remover");

        btn.onclick = () => removerTarefa(index);

        li.appendChild(btn);
        lista.appendChild(li);
    });
}

function removerTarefa(index) {
    const tarefas = obterTarefas();
    tarefas.splice(index, 1);
    salvarTarefas(tarefas);
    listarTarefas();
}

function limparTudo() {
    localStorage.removeItem("tarefas");
    listarTarefas();
}

// Carrega automaticamente ao abrir a página
window.onload = listarTarefas;