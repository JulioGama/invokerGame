let slots = [];
let history = [];

// Mapa com as combinações corretas e comandos para legenda
const spellBook = {
  "QQQ": { name: "Cold Snap", image: "cold_snap.png", combo: "Q Q Q" },
  "QQW": { name: "Ghost Walk", image: "ghost_walk.png", combo: "Q Q W" },
  "QQE": { name: "Ice Wall", image: "ice_wall.png", combo: "Q Q E" },
  "WWW": { name: "EMP", image: "emp.png", combo: "W W W" },
  "WWQ": { name: "Tornado", image: "tornado.png", combo: "W W Q" },
  "WWE": { name: "Alacrity", image: "alacrity.png", combo: "W W E" },
  "EEE": { name: "Sun Strike", image: "sun_strike.png", combo: "E E E" },
  "EEQ": { name: "Forge Spirit", image: "forge_spirit.png", combo: "E E Q" },
  "EEW": { name: "Chaos Meteor", image: "chaos_meteor.png", combo: "E E W" },
  "QWE": { name: "Deafening Blast", image: "deafening_blast.png", combo: "Q W E" }
};

// Função auxiliar para ordenar letras de uma string (ex: "QEQ" -> "EEQ")
function sortCombo(combo) {
  return combo.split('').sort().join('');
}

function updateSlots() {
  const images = {
    'Q': 'images_standardSkills/quas.png',
    'W': 'images_standardSkills/wex.png',
    'E': 'images_standardSkills/exort.png'
  };

  for (let i = 0; i < 3; i++) {
    const slot = document.getElementById('s' + (i + 1));
    const label = slot.querySelector('.slot-label');
    slot.style.backgroundImage = '';
    if (slots[i]) {
      slot.style.backgroundImage = `url('${images[slots[i]]}')`;
      if (label) label.textContent = slots[i];
    } else {
      if (label) label.textContent = '';
    }
  }
}

function invoke() {
  const combo = slots.join('');
  const sortedCombo = sortCombo(combo);

  // Busca spell com base na combinação ordenada
  let spell = null;
  for (const key in spellBook) {
    if (sortCombo(key) === sortedCombo) {
      spell = spellBook[key];
      break;
    }
  }

  let spellName = "Combinação desconhecida";
  let spellImage = null;

  if (spell) {
    spellName = spell.name;
    spellImage = spell.image;
  }

  // Atualiza resultado com nome + imagem
  const resultDiv = document.getElementById('result');
  if (spellImage) {
    resultDiv.innerHTML = `
      <div class="spell-display">
        <img src="images_combinationSkills/${spellImage}" alt="${spellName}">
        <span>${spellName}</span>
      </div>
    `;
  } else {
    resultDiv.textContent = '⚡ ' + spellName;
  }

  // Atualiza histórico sem repetir
  if (spellImage && !history.includes(spellImage)) {
    history.unshift(spellImage);
    if (history.length > 2) history.pop();
  }

  for (let i = 0; i < 2; i++) {
    const histSlot = document.getElementById(`history${i + 1}`);
    if (history[i]) {
      histSlot.style.backgroundImage = `url('images_combinationSkills/${history[i]}')`;
      histSlot.classList.add('filled');
    } else {
      histSlot.style.backgroundImage = '';
      histSlot.classList.remove('filled');
    }
  }

  // Efeito de brilho no slot de Invoke
  const invokeSlot = document.getElementById('invoke-slot');
  invokeSlot.classList.remove('invoke-glow');
  void invokeSlot.offsetWidth;
  invokeSlot.classList.add('invoke-glow');

  // Toca som do Invoke
  const audio = document.getElementById('invoke-sound');
  if (audio) {
    audio.currentTime = 0;
    audio.play().catch(() => {});
  }

  // Toca som da skill específica, se houver
  if (spellImage) {
    const skillAudio = new Audio(`soundsSkills/${spellImage.replace('.png', '.mp3')}`);
    skillAudio.play().catch(() => {});
  }

  updateSlots();
}

// Renderiza legenda de spells
function renderSpellLegend() {
  const spellListDiv = document.getElementById('spell-list');
  if (!spellListDiv) return;

  spellListDiv.innerHTML = '';

  for (const combo in spellBook) {
    const spell = spellBook[combo];

    const spellDiv = document.createElement('div');
    spellDiv.className = 'spell-entry';

    spellDiv.innerHTML = `
      <img src="images_combinationSkills/${spell.image}" alt="${spell.name}">
      <div class="spell-info">
        <div class="spell-name">${spell.name}</div>
        <div class="spell-combo">${spell.combo}</div>
      </div>
    `;

    spellListDiv.appendChild(spellDiv);
  }
}

// Escuta teclas
document.addEventListener('keydown', (e) => {
  const key = e.key.toUpperCase();
  if (['Q', 'W', 'E'].includes(key)) {
    if (slots.length >= 3) slots.shift();
    slots.push(key);
    updateSlots();
  } else if (key === 'R') {
    invoke();
  }
});

// Renderiza legenda ao carregar
document.addEventListener('DOMContentLoaded', () => {
  renderSpellLegend();
});
