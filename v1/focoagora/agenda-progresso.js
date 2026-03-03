const dataInput = document.getElementById("dataTarefa");
const horaInput = document.getElementById("horaTarefa");
const nomeInput = document.getElementById("nomeTarefa");
const lista = document.getElementById("listaTarefas");
const btnAdd = document.getElementById("adicionarBtn");
const barra = document.getElementById("barraProgresso");
const textoProgresso = document.getElementById("textoProgresso");

btnAdd.addEventListener("click", adicionarTarefa);

let tarefas = JSON.parse(localStorage.getItem("tarefas") || "[]");
carregarTarefas();
setInterval(verificarAlertas, 60000);

function adicionarTarefa() {
  const data = dataInput.value;
  const hora = horaInput.value;
  const nome = nomeInput.value.trim();

  if (!data || !hora || !nome) {
    alert("Preencha a data, hora e descrição da tarefa!");
    return;
  }

  tarefas.push({ data, hora, nome, concluida: false });
  salvarTarefas();
  renderizarTarefas();
  nomeInput.value = "";
}

function renderizarTarefas() {
  lista.innerHTML = "";
  tarefas.forEach((t, i) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div>
        <span style="${t.concluida ? 'text-decoration: line-through; color: #999;' : ''}">
          ${t.data} ${t.hora} - ${t.nome}
        </span>
      </div>
      <div>
        ${t.concluida 
          ? '<span style="color:#0f0;">✔️ Concluída</span>' 
          : `<button onclick="concluirTarefa(${i})">✅ Concluir</button>`}
        <button onclick="editarTarefa(${i})">✏️</button>
        <button onclick="confirmarExclusao(${i})">🗑️</button>
      </div>
    `;
    lista.appendChild(li);
  });
  atualizarProgresso();
}

function concluirTarefa(index) {
  tarefas[index].concluida = true;
  salvarTarefas();
  renderizarTarefas();
}

function editarTarefa(index) {
  const t = tarefas[index];
  const novoNome = prompt("Editar descrição da tarefa:", t.nome);
  const novaHora = prompt("Editar hora da tarefa:", t.hora);
  const novaData = prompt("Editar data da tarefa (AAAA-MM-DD):", t.data);

  if (novoNome && novaHora && novaData) {
    tarefas[index] = { ...t, data: novaData, hora: novaHora, nome: novoNome };
    salvarTarefas();
    renderizarTarefas();
  }
}

function confirmarExclusao(index) {
  if (confirm("Deseja realmente excluir esta tarefa?")) {
    tarefas.splice(index, 1);
    salvarTarefas();
    renderizarTarefas();
  }
}

function salvarTarefas() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function carregarTarefas() {
  renderizarTarefas();
}

function verificarAlertas() {
  const agora = new Date();
  const horaAtual = agora.toTimeString().slice(0, 5);
  const dataAtual = agora.toISOString().split("T")[0];

  tarefas.forEach(t => {
    if (t.data === dataAtual && t.hora === horaAtual) {
      alert(`🔔 Lembrete: Tarefa "${t.nome}" marcada para agora!`);
    }
  });
}

function atualizarProgresso() {
  const total = tarefas.length;
  const concluidas = tarefas.filter(t => t.concluida).length;
  const porcentagem = total === 0 ? 0 : Math.round((concluidas / total) * 100);

  barra.style.width = `${porcentagem}%`;
  textoProgresso.textContent = `${porcentagem}% concluído`;

  if (porcentagem === 100 && total > 0) {
    textoProgresso.textContent = "🎉 Todas as tarefas concluídas!";
  }
}
