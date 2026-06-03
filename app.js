/* ============================================================
   WEDDING GIFTS — app.js
   Edite os dados abaixo para personalizar a página
   ============================================================ */

// ── SENHA DE ADMINISTRADOR ────────────────────────────────
// Troque para a senha que quiser:
const ADMIN_PASSWORD = 'casamento2026';

// ── CONFIGURAÇÕES GLOBAIS ──────────────────────────────────
// Para mudar a chave PIX e o destinatário, clique em "✏️ Editar"
// na página e vá para a aba "Chave PIX".
// Ou edite diretamente aqui:
const CONFIG_KEY = 'wedding_gifts_config';

const DEFAULT_CONFIG = {
  pixKey: 'cadoce@yahoo.com.br',   // ← Chave PIX
  pixRecipient: 'Ana Carolliny',   // ← Nome do destinatário
};

// ── LISTA DE PRESENTES (padrão) ────────────────────────────
// Campos: name (nome), price (valor em reais), image (URL da foto)
// Para adicionar/remover/editar use o botão "✏️ Editar" na página.
const DEFAULT_GIFTS = [
  {
    name: 'Lua de Mel =) ',
    price: 45,
    image: 'https://i.ytimg.com/vi/z7-ZYXpJ_EU/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AG-B4AC0AWKAgwIABABGEcgVihlMA8=&rs=AOn4CLBdO98FWbeHerxj2NU8ChIGziibCA?w=600&q=80',
  },
  {
    name: 'Jantar Romântico',
    price: 30,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5CDSBOApIPBtQ979naTMxnZXvA8g12quYoQ&s?w=600&q=80',
  },
  {
    name: 'Passeio de nave',
    price: 280,
    image: 'https://cdn.ahnegao.com.br/wp-content/uploads/2011/07/russia.jpg?w=600&q=80',
  },
  {
    name: 'Psicologo pra noiva não me matar',
    price: 35,
    image: 'https://gatices.blogfolha.uol.com.br/files/2019/11/smudge1.jpg?w=600&q=80',
  },
  {
    name: 'Café da manhã (leve)',
    price: 25,
    image: 'https://i.ytimg.com/vi/UGZkNaxYwms/maxresdefault.jpg?w=600&q=80',
  },
  {
    name: 'Trocado pro noivo',
    price: 0,10,
    image: 'https://pbs.twimg.com/media/FeesiaFWIAAGfVO.png?w=600&q=80',
  },
  {
    name: 'Tour historico saudável',
    price: 220,
    image: 'https://images.adsttc.com/media/images/5ae7/1b19/f197/ccfe/da00/0439/newsletter/2329332355_d547d28e14_b.jpg?1525095187?w=600&q=80',
  },
  {
    name: 'Piscanha',
    price: 150,
    image: 'https://jornal.camposoberano.com.br/wp-content/uploads/2023/03/abobora-picanha-e-o-agro-brasileiro-tudo-que-voce-precisa-saber.jpg?w=600&q=80',
  },
  {
    name: 'Decoração do Lar',
    price: 275,
    image: 'https://i.ytimg.com/vi/wUwVmCgahVk/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDcxkGX6BV8fisy6M3_WG-3H4GqjA?w=600&q=80',
  },
  {
    name: 'Farmacia pra noiva',
    price: 120,
    image: 'https://static.congressoemfoco.com.br/2020/05/20200423143117596347e.jpg?w=600&q=80',
  },
  {
    name: '  "Vinho" caro',
    price: 300,
    image: 'https://imagem.natelinha.uol.com.br/original/zeca-pagodinho-quase-abandonou-a-carreira_9212.jpeg?w=600&q=80',
  },
  {
    name: 'Contribuição Livre',
    price: 100,
    image: 'https://pbs.twimg.com/media/En2NlsaXcAoIKPg.jpg?w=600&q=80',
  },
];

/* ============================================================
   STATE — persiste no localStorage
   ============================================================ */
function loadState() {
  try {
    const raw = localStorage.getItem(CONFIG_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return { config: { ...DEFAULT_CONFIG }, gifts: [...DEFAULT_GIFTS] };
}

function saveState(state) {
  localStorage.setItem(CONFIG_KEY, JSON.stringify(state));
}

let state = loadState();

/* ============================================================
   HELPERS
   ============================================================ */
function formatPrice(value) {
  const parts = Number(value).toFixed(2).split('.');
  const intPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return { int: intPart, dec: parts[1] };
}

function el(id) { return document.getElementById(id); }

/* ============================================================
   RENDER GIFTS
   ============================================================ */
function renderGifts() {
  const app = el('app');
  app.innerHTML = '';

  const title = document.createElement('p');
  title.className = 'section-title';
  title.textContent = '';
  app.appendChild(title);

  const sub = document.createElement('p');
  sub.className = 'section-subtitle';
  sub.textContent = 'Escolha com carinho, ou não...';
  app.appendChild(sub);

  const grid = document.createElement('div');
  grid.className = 'gifts-grid';

  if (state.gifts.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.innerHTML = '<p>Nenhum presente cadastrado ainda. Clique em ✏️ Editar para adicionar.</p>';
    grid.appendChild(empty);
  } else {
    state.gifts.forEach((gift, index) => {
      const { int, dec } = formatPrice(gift.price);
      const card = document.createElement('article');
      card.className = 'gift-card';
      card.setAttribute('aria-label', gift.name);
      card.innerHTML = `
        <div class="gift-card__img-wrap">
          <img
            class="gift-card__img"
            src="${escHtml(gift.image)}"
            alt="${escHtml(gift.name)}"
            loading="lazy"
            onerror="this.src='https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=600&q=80'"
          />
        </div>
        <div class="gift-card__body">
          <span class="gift-card__corner">Presente</span>
          <h2 class="gift-card__name">${escHtml(gift.name)}</h2>
          <p class="gift-card__price">
            <strong>R$</strong>${int}<span class="gift-card__cents">,${dec}</span>
          </p>
          <button
            class="gift-card__btn"
            data-index="${index}"
            aria-label="Presentear com ${escHtml(gift.name)}"
          >Presentear</button>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  app.appendChild(grid);

  // Attach click events to "Presentear" buttons
  grid.querySelectorAll('.gift-card__btn').forEach(btn => {
    btn.addEventListener('click', () => openPixModal(Number(btn.dataset.index)));
  });
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ============================================================
   PIX MODAL
   ============================================================ */
function openPixModal(index) {
  const gift = state.gifts[index];
  if (!gift) return;

  el('modal-gift-name').textContent = gift.name;
  const { int, dec } = formatPrice(gift.price);
  el('modal-price').textContent = `R$ ${int},${dec}`;
  el('pix-key-display').textContent = state.config.pixKey || 'Chave não configurada';
  el('pix-recipient').textContent = state.config.pixRecipient || '—';
  el('pix-copied-msg').textContent = '';

  const modal = el('pix-modal');
  modal.removeAttribute('hidden');
  modal.focus();
}

function closePixModal() {
  el('pix-modal').setAttribute('hidden', '');
}

el('modal-close-btn').addEventListener('click', closePixModal);
el('pix-modal').addEventListener('click', e => {
  if (e.target === el('pix-modal')) closePixModal();
});

el('copy-pix-btn').addEventListener('click', () => {
  const key = state.config.pixKey;
  if (!key) return;
  navigator.clipboard.writeText(key).then(() => {
    el('pix-copied-msg').textContent = '✓ Chave copiada com sucesso!';
    setTimeout(() => { el('pix-copied-msg').textContent = ''; }, 3000);
  }).catch(() => {
    // Fallback for non-https
    const ta = document.createElement('textarea');
    ta.value = key;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    el('pix-copied-msg').textContent = '✓ Chave copiada!';
    setTimeout(() => { el('pix-copied-msg').textContent = ''; }, 3000);
  });
});

/* ============================================================
   EDIT MODAL
   ============================================================ */
el('open-edit-btn').addEventListener('click', () => {
  const senha = prompt('🔒 Digite a senha de administrador:');
  if (senha === null) return; // cancelou
  if (senha !== ADMIN_PASSWORD) {
    alert('Senha incorreta.');
    return;
  }
  openEditModal();
});
el('edit-modal-close').addEventListener('click', closeEditModal);
el('edit-modal').addEventListener('click', e => {
  if (e.target === el('edit-modal')) closeEditModal();
});

function openEditModal() {
  renderEditGiftsList();
  el('edit-pix-key').value = state.config.pixKey || '';
  el('edit-pix-recipient').value = state.config.pixRecipient || '';
  el('pix-save-feedback').textContent = '';
  el('edit-modal').removeAttribute('hidden');
  switchTab('gifts-tab');
}

function closeEditModal() {
  el('edit-modal').setAttribute('hidden', '');
}

// Tabs
document.querySelectorAll('.edit-tab').forEach(tab => {
  tab.addEventListener('click', () => switchTab(tab.dataset.tab));
});

function switchTab(tabId) {
  document.querySelectorAll('.edit-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tabId));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.toggle('active', c.id === tabId));
}

// Render gifts thumbnails in edit modal
function renderEditGiftsList() {
  const list = el('edit-gifts-list');
  list.innerHTML = '';
  state.gifts.forEach((gift, index) => {
    const thumb = document.createElement('div');
    thumb.className = 'edit-gift-thumb';
    thumb.setAttribute('role', 'button');
    thumb.setAttribute('tabindex', '0');
    thumb.setAttribute('aria-label', `Editar ${gift.name}`);
    thumb.innerHTML = `
      <img src="${escHtml(gift.image)}" alt="${escHtml(gift.name)}" loading="lazy"
           onerror="this.src='https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=600&q=80'" />
      <p>${escHtml(gift.name)}</p>
    `;
    thumb.addEventListener('click', () => openSingleEditModal(index));
    thumb.addEventListener('keydown', e => { if (e.key === 'Enter') openSingleEditModal(index); });
    list.appendChild(thumb);
  });
}

// Save PIX config
el('save-pix-btn').addEventListener('click', () => {
  const key = el('edit-pix-key').value.trim();
  const recipient = el('edit-pix-recipient').value.trim();
  if (!key) {
    el('pix-save-feedback').textContent = 'Por favor, informe a chave PIX.';
    return;
  }
  state.config.pixKey = key;
  state.config.pixRecipient = recipient;
  saveState(state);
  el('pix-save-feedback').textContent = '✓ Salvo com sucesso!';
  setTimeout(() => { el('pix-save-feedback').textContent = ''; }, 3000);
});

// Add new gift
el('new-gift-image').addEventListener('input', () => {
  const url = el('new-gift-image').value.trim();
  const preview = el('new-gift-preview');
  if (url) {
    preview.src = url;
    preview.style.display = 'block';
  } else {
    preview.style.display = 'none';
  }
});

el('add-gift-btn').addEventListener('click', () => {
  const name  = el('new-gift-name').value.trim();
  const price = parseFloat(el('new-gift-price').value);
  const image = el('new-gift-image').value.trim();

  if (!name) { el('add-gift-feedback').textContent = 'Informe o nome do presente.'; return; }
  if (isNaN(price) || price < 0) { el('add-gift-feedback').textContent = 'Informe um valor válido.'; return; }
  if (!image) { el('add-gift-feedback').textContent = 'Informe a URL da imagem.'; return; }

  state.gifts.push({ name, price, image });
  saveState(state);
  renderGifts();
  renderEditGiftsList();

  el('new-gift-name').value = '';
  el('new-gift-price').value = '';
  el('new-gift-image').value = '';
  el('new-gift-preview').style.display = 'none';
  el('add-gift-feedback').textContent = '✓ Presente adicionado!';
  setTimeout(() => { el('add-gift-feedback').textContent = ''; }, 3000);
});

/* ============================================================
   SINGLE GIFT EDIT MODAL
   ============================================================ */
el('single-edit-close').addEventListener('click', closeSingleEditModal);
el('single-edit-modal').addEventListener('click', e => {
  if (e.target === el('single-edit-modal')) closeSingleEditModal();
});

function openSingleEditModal(index) {
  const gift = state.gifts[index];
  if (!gift) return;
  el('single-edit-index').value = index;
  el('single-edit-name').value = gift.name;
  el('single-edit-price').value = gift.price;
  el('single-edit-image').value = gift.image;
  updateSinglePreview();
  el('single-edit-feedback').textContent = '';
  el('single-edit-modal').removeAttribute('hidden');
}

function closeSingleEditModal() {
  el('single-edit-modal').setAttribute('hidden', '');
}

el('single-edit-image').addEventListener('input', updateSinglePreview);

function updateSinglePreview() {
  const url = el('single-edit-image').value.trim();
  const preview = el('single-edit-preview');
  if (url) { preview.src = url; preview.style.display = 'block'; }
  else { preview.style.display = 'none'; }
}

el('single-edit-save').addEventListener('click', () => {
  const index = parseInt(el('single-edit-index').value, 10);
  const name  = el('single-edit-name').value.trim();
  const price = parseFloat(el('single-edit-price').value);
  const image = el('single-edit-image').value.trim();

  if (!name)  { el('single-edit-feedback').textContent = 'Informe o nome.'; return; }
  if (isNaN(price)) { el('single-edit-feedback').textContent = 'Informe um valor válido.'; return; }
  if (!image) { el('single-edit-feedback').textContent = 'Informe a URL da imagem.'; return; }

  state.gifts[index] = { name, price, image };
  saveState(state);
  renderGifts();
  renderEditGiftsList();
  el('single-edit-feedback').textContent = '✓ Salvo!';
  setTimeout(closeSingleEditModal, 900);
});

el('single-edit-delete').addEventListener('click', () => {
  const index = parseInt(el('single-edit-index').value, 10);
  if (!confirm(`Excluir "${state.gifts[index]?.name}"?`)) return;
  state.gifts.splice(index, 1);
  saveState(state);
  renderGifts();
  renderEditGiftsList();
  closeSingleEditModal();
});

/* ============================================================
   KEYBOARD ACCESSIBILITY — close modals on Escape
   ============================================================ */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (!el('single-edit-modal').hasAttribute('hidden')) { closeSingleEditModal(); return; }
    if (!el('edit-modal').hasAttribute('hidden'))        { closeEditModal();       return; }
    if (!el('pix-modal').hasAttribute('hidden'))         { closePixModal();        return; }
  }
});

/* ============================================================
   INIT
   ============================================================ */
renderGifts();
