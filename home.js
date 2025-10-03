// Configurações

if (!localStorage.getItem("token")) {
    window.location.href = "login.html";
}

const token = localStorage.getItem("token");
const url = "https://backend-todo-production-6d54.up.railway.app/";


// Protege a rota contra acesso sem token

// Headers padrão para as requisições
const headers = {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${token}`
};

// Função para criar um item de tarefa
function criarItemTarefa(tarefa) {
    const li = document.createElement("li");
    li.setAttribute("data-id", tarefa.id);

    const span = document.createElement("span");
    span.textContent = tarefa.descricao;
    span.style.cursor = "pointer";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Deletar";
    deleteBtn.style.marginLeft = "10px";
    deleteBtn.style.cursor = "pointer";

    // Event listener para deletar
    deleteBtn.addEventListener("click", () => {
        deletarTarefa(tarefa.id, li);
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    return li;
}

// Função para deletar tarefa
function deletarTarefa(tarefaId, elemento) {
    fetch(url + `tarefas/${tarefaId}`, {
        method: "DELETE",
        headers: headers
    })
    .then(response => response.json())
    .then(data => {
        console.log(data);
        elemento.remove();
    })
    .catch(error => {
        console.error("Erro ao deletar tarefa:", error);
    });
}

// Função para adicionar nova tarefa
function adicionarTarefa() {
    const descricao = document.getElementById("inDescricao").value.trim();
    
    if (!descricao) {
        alert("Por favor, digite uma descrição para a tarefa.");
        return;
    }

    fetch(url + "tarefas", {
        method: "POST",
        headers: headers,
        body: JSON.stringify({ descricao })
    })
    .then(response => response.json())
    .then(data => {
        const todoList = document.getElementById("todo-list");
        const novoItem = criarItemTarefa(data.tarefa);
        todoList.insertBefore(novoItem, todoList.firstChild);
        
        // Limpar o campo de input
        document.getElementById("inDescricao").value = "";
    })
    .catch(error => {
        console.error("Erro ao adicionar tarefa:", error);
    });
}

// Função para carregar todas as tarefas
function carregarTarefas() {
    fetch(url + "tarefas", {
        method: "GET",
        headers: headers
    })
    .then(response => response.json())
    .then(data => {
        const todoList = document.getElementById("todo-list");
        todoList.innerHTML = ""; // Limpar lista antes de carregar
        
        data.tarefas.forEach(tarefa => {
            const item = criarItemTarefa(tarefa);
            todoList.appendChild(item);
        });
    })
    .catch(error => {
        console.error("Erro ao carregar tarefas:", error);
    });
}

// Event listeners
document.querySelector("#btnAdd").addEventListener("click", adicionarTarefa);

// Carregar tarefas ao inicializar a página
carregarTarefas();