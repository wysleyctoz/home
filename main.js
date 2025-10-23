document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('form-busca');
  if (form) {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const q = document.getElementById('campo-busca').value.trim();
      if (!q) return alert('Por favor, digite o nome do prato ou ingrediente.');
      localStorage.setItem('ultimaBusca', q);
      salvarBusca(q);
      window.location.href = 'receitas.html';
    });
    renderUltimasBuscas();
  }

  if (window.location.pathname.endsWith('receitas.html')) {
    fetchAndRenderResults();
  }
});

// ======================= SIMULA RESULTADOS =======================
function fetchAndRenderResults() {
  const container = document.getElementById('lista-receitas');
  const busca = localStorage.getItem('ultimaBusca');
  if (!container || !busca) {
    container.innerHTML = '<p class="muted">Nenhuma busca recente. Volte para a página inicial.</p>';
    return;
  }

  const receitasFalsas = [
    {
      title: 'Bolo de Cenoura',
      ingredients: 'cenoura, farinha, açúcar, ovos',
      instructions: 'Misture tudo e asse por 40 minutos.'
    },
    {
      title: 'Brigadeiro',
      ingredients: 'leite condensado, chocolate, manteiga',
      instructions: 'Cozinhe até engrossar e enrole.'
    },
    {
      title: 'Mousse de Maracujá',
      ingredients: 'suco de maracujá, leite condensado, creme de leite',
      instructions: 'Bata tudo no liquidificador e leve à geladeira.'
    }
  ];

  container.innerHTML = receitasFalsas.map((r, i) => renderCard(r, i)).join('');
}

//  COMPONENTES
function renderCard(r, idx) {
  return `
    <article class="recipe-card" role="article" aria-labelledby="title-${idx}">
      <h3 id="title-${idx}">${escapeHtml(r.title)}</h3>
      <p><strong>Ingredientes:</strong> ${escapeHtml(r.ingredients)}</p>
      <p><strong>Modo de preparo:</strong><br>${escapeHtml(r.instructions)}</p>
      <div class="actions">
        <button class="btn" onclick="copyRecipe(${idx})">📋 Copiar receita</button>
      </div>
    </article>
  `;
}

function copyRecipe(idx) {
  const card = document.querySelectorAll('.recipe-card')[idx];
  if (!card) return;
  const texto = card.innerText;
  navigator.clipboard.writeText(texto)
    .then(() => alert('Receita copiada!'))
    .catch(() => alert('Não foi possível copiar.'));
}

//  HISTÓRICO 
function salvarBusca(q) {
  let buscas = JSON.parse(localStorage.getItem('buscasRecentes') || '[]');
  if (!buscas.includes(q)) {
    buscas.unshift(q);
    if (buscas.length > 5) buscas = buscas.slice(0, 5);
    localStorage.setItem('buscasRecentes', JSON.stringify(buscas));
  }
}

function renderUltimasBuscas() {
  const container = document.getElementById('fav-list');
  if (!container) return;
  let buscas = JSON.parse(localStorage.getItem('buscasRecentes') || '[]');
  if (buscas.length === 0) {
    container.innerHTML = '<p class="muted">Nenhuma busca recente.</p>';
    return;
  }
  container.innerHTML = buscas.map(b =>
    `<button class="btn-secondary" onclick="reBuscar('${escapeAttr(b)}')">${escapeHtml(b)}</button>`
  ).join(' ');
}

function reBuscar(q) {
  localStorage.setItem('ultimaBusca', q);
  window.location.href = 'receitas.html';
}

//  UTILITÁRIOS
function escapeHtml(str) {
  return String(str || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function escapeAttr(s) {
  return String(s || '').replaceAll("'", "\\'");
}

