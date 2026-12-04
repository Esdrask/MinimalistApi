
const API_URL = "/todoitems";

const taskName = document.getElementById("taskName");
const addTask = document.getElementById("addTask");
const tasks = document.getElementById("tasks");

// Busca as tarefas cadastradas na API
async function carregarTarefas() {
    try {
        const resposta = await fetch(API_URL);

        if (!resposta.ok) {
            throw new Error("Não foi possível buscar as tarefas.");
        }

        const lista = await resposta.json();

        tasks.innerHTML = "";

        if (lista.length === 0) {
            tasks.textContent = "Nenhuma tarefa cadastrada.";
            return;
        }

        lista.forEach(function(tarefa) {
            const item = document.createElement("p");

            item.textContent =
                (tarefa.isComplete ? "✓ " : "○ ") + tarefa.name;

            tasks.appendChild(item);
        });

    } catch (erro) {
        console.error(erro);
        tasks.textContent = "Erro ao carregar as tarefas.";
    }
}

// Cadastra uma nova tarefa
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
            throw new Error("Não foi possível cadastrar a tarefa.");
        }

        taskName.value = "";
        await carregarTarefas();

    } catch (erro) {
        console.error(erro);
        alert("Erro ao cadastrar a tarefa.");
    }
}

// Quando clicar no botão, cadastra a tarefa
addTask.addEventListener("click", cadastrarTarefa);

// Carrega as tarefas quando a página abrir
carregarTarefas();
