
const API_URL = "/todoitems";

const taskName = document.getElementById("taskName");
const addTask = document.getElementById("addTask");
const tasks = document.getElementById("tasks");

// Elementos da barra de progresso
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");

// Elementos do painel
const totalTasks = document.getElementById("totalTasks");
const pendingTasks = document.getElementById("pendingTasks");
const completedTasks = document.getElementById("completedTasks");

// Busca as tarefas
async function carregarTarefas() {
    try {
        const resposta = await fetch(API_URL);

        if (!resposta.ok) {
            throw new Error("Erro ao buscar tarefas.");
        }

        const lista = await resposta.json();

        // Calcula os indicadores
        const concluidas = lista.filter(tarefa => tarefa.isComplete).length;
        const pendentes = lista.length - concluidas;

        // Calcula a porcentagem de conclusão
        const porcentagem = lista.length === 0
        ? 0
        : Math.round((concluidas / lista.length) * 100);

        // Atualiza a barra de progresso
        progressText.textContent = `${porcentagem}% concluído`;
        progressBar.style.width = `${porcentagem}%`;

        totalTasks.textContent = lista.length;
        pendingTasks.textContent = pendentes;
        completedTasks.textContent = concluidas;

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
                atualizarTarefa(tarefa, tarefa.name, !tarefa.isComplete);
            });

            // Botão editar
            const botaoEditar = document.createElement("button");

            botaoEditar.textContent = "Editar";

            botaoEditar.addEventListener("click", function() {
                editarTarefa(tarefa);
            });

            // Botão excluir
            const botaoExcluir = document.createElement("button");

            botaoExcluir.textContent = "Excluir";

            botaoExcluir.addEventListener("click", function() {
                excluirTarefa(tarefa.id);
            });

            item.appendChild(nome);
            item.appendChild(botao);
            item.appendChild(botaoEditar);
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
async function atualizarTarefa(tarefa, novoNome, novoEstado) {
    try {
        const resposta = await fetch(`${API_URL}/${tarefa.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: novoNome,
                isComplete: novoEstado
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

// Edita o nome da tarefa
async function editarTarefa(tarefa) {
    const novoNome = prompt("Digite o novo nome da tarefa:", tarefa.name);

    if (novoNome === null) {
        return;
    }

    if (novoNome.trim() === "") {
        alert("O nome da tarefa não pode ficar vazio.");
        return;
    }

    await atualizarTarefa(
        tarefa,
        novoNome.trim(),
        tarefa.isComplete
    );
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
