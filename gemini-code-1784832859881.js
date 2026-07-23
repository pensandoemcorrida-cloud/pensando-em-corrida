// --- ESTADO DO APP ---
let historicoTiros = [];

// --- NAVEGAÇÃO ENTRE TELAS ---
function abrirTela(idTela, elementoMenu) {
  document.querySelectorAll('.tela').forEach(t => t.classList.remove('ativa'));
  document.querySelectorAll('.item-menu').forEach(m => m.classList.remove('ativo'));

  document.getElementById(idTela).classList.add('ativa');
  if (elementoMenu) elementoMenu.classList.add('ativo');
}

// --- REGISTRO DE TIROS (SEM CRONÔMETRO) ---
function registrarTiroDirecto(distancia) {
  const horaAtual = new Date().toLocaleTimeString().slice(0, 5);

  // Vibração do celular confirmando o registro
  if ("vibrate" in navigator) {
    navigator.vibrate([200, 100, 200]);
  }

  const registro = {
    distancia: distancia,
    hora: horaAtual
  };

  historicoTiros.unshift(registro);
  renderizarHistorico();
}

function renderizarHistorico() {
  const container = document.getElementById("historicoTiros");
  if (historicoTiros.length === 0) return;

  container.innerHTML = historicoTiros.map(t => `
    <div class="historico-item">
      <span>🏃 Tiro concluído: <strong>${t.distancia}</strong></span>
      <span>⏰ ${t.hora}</span>
    </div>
  `).join('');
}

// --- CARREGAMENTO DOS DADOS DO PAINEL ---
window.onload = () => {
  document.getElementById("treinoHoje").innerHTML = "<strong>Tiros de Velocidade</strong><br>6 x 400m (Pace alvo: 4:50/km)";
  document.getElementById("percentualTexto").innerText = "40% da meta semanal concluída";
  document.getElementById("barraProgresso").style.width = "40%";

  document.getElementById("listaTreinos").innerHTML = `
    <tr><td>Terça</td><td><strong>Corrida Leve 6km</strong></td></tr>
    <tr><td>Quinta</td><td><strong>Tiros 6x400m</strong></td></tr>
    <tr><td>Sábado</td><td><strong>Longão 10km</strong></td></tr>
  `;
};