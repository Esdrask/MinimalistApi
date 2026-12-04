
const API_URL = "/todoitems";

const taskName = document.getElementById("taskName");
const addTask = document.getElementById("addTask");
const tasks = document.getElementById("tasks");

// Busca as tarefas
async function carregarTarefas() {
    try {
        const resposta = await fetch(API_URL);

        if (!resposta.ok) {
            throw new Error("Erro ao buscar tarefas.");
        }

        const lista = await resposta.json();

        tasks.innerHTML = "";

        if (lista.length === 0) {
            tasks.textContent = "Nenhuma tarefa cadastrada.";
            return;
        }

        lista.forEach(function(tarefa) {
            const item = document.createElement("div");

            const nome = document.createElement("span");
            nome.textContent = tarefa.name;

            if (tarefa.isComplete) {
                nome.style.textDecoration = "line-through";
            }

            // Botão concluir ou desfazer
            const botao = document.createElement("button");

            botao.textContent = tarefa.isComplete
                ? "Desfazer"
                : "Concluir";

            botao.addEventListener("click", function() {
                atualizarTarefa(tarefa);
            });

            // Botão excluir
            const botaoExcluir = document.createElement("button");

            botaoExcluir.textContent = "Excluir";

            botaoExcluir.addEventListener("click", function() {
                excluirTarefa(tarefa.id);
            });

            item.appendChild(nome);
            item.appendChild(botao);
            item.appendChild(botaoExcluir);

            tasks.appendChild(item);
        });

    } catch (erro) {
        console.error(erro);
        tasks.textContent = "Erro ao carregar as tarefas.";
    }
}

// Cadastra uma tarefa
async function cadastrarTarefa() {
    const nome = taskName.value.trim();

    if (nome === "") {
        alert("Digite o nome da tarefa.");
        return;
    }

    try {
        const resposta = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: nome,
                isComplete: false
            })
        });

        if (!resposta.ok) {
            throw new Error("Erro ao cadastrar tarefa.");
        }

        taskName.value = "";
        await carregarTarefas();

    } catch (erro) {
        console.error(erro);
        alert("Erro ao cadastrar a tarefa.");
    }
}

// Atualiza uma tarefa
async function atualizarTarefa(tarefa) {
    try {
        const resposta = await fetch(`${API_URL}/${tarefa.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: tarefa.name,
                isComplete: !tarefa.isComplete
            })
        });

        if (!resposta.ok) {
            throw new Error("Erro ao atualizar tarefa.");
        }

        await carregarTarefas();

    } catch (erro) {
        console.error(erro);
        alert("Não foi possível atualizar a tarefa.");
    }
}

// Exclui uma tarefa
async function excluirTarefa(id) {
    const confirmar = confirm("Deseja realmente excluir esta tarefa?");

    if (!confirmar) {
        return;
    }

    try {
        const resposta = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!resposta.ok) {
            throw new Error("Erro ao excluir tarefa.");
        }

        await carregarTarefas();

    } catch (erro) {
        console.error(erro);
        alert("Não foi possível excluir a tarefa.");
    }
}

// Eventos e carregamento inicial
addTask.addEventListener("click", cadastrarTarefa);

carregarTarefas();
