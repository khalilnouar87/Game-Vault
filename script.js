// ============================================================
//  GAME VAULT — Complete Feature-Rich Edition
//  Includes: Search, Filters, Stats, Notes, Status, Theme, 
//  Export/Import, Toast, View Toggle, ADD GAME, DELETE GAME
// ============================================================

// ===== GAME DATA =====
let GAMES_DATA = [
  { id: '007', name: '007 Blood Stone', img: 'pic/007.jpg', link: 'CHARACTERS/007 BLOOD STONE/007 blood stone.html' },
  { id: 'plaguetale1', name: 'A Plague Tale : Innocence', img: 'pic/plaguetale1.jpg', link: '' },
  { id: 'plaguetale2', name: 'A Plague Tale : Requiem', img: 'pic/plaguetale2.jpg', link: '' },
  { id: 'alanwake', name: 'Alan Wake', img: 'pic/alanwake.jpg', link: 'CHARACTERS/ALAN WAKE/alan wake.html' },
  { id: 'alanwake2', name: 'Alan Wake II', img: 'pic/alanwake2.jpg', link: 'CHARACTERS/ALAN WAKE II/alan wake ii.html' },
  { id: 'awayout', name: 'A Way Out', img: 'pic/a way out.jpg', link: '' },
  { id: 'ac1', name: "Assassin's Creed", img: 'pic/ac1.jpg', link: '' },
  { id: 'ac2', name: "Assassin's Creed II", img: 'pic/ac2.jpg', link: '' },
  { id: 'acbrotherhood', name: "Assassin's Creed Brotherhood", img: 'pic/ac brotherhood.jpg', link: '' },
  { id: 'acrevelation', name: "Assassin's Creed Revelation", img: 'pic/ac revelation.jpg', link: '' },
  { id: 'ac3', name: "Assassin's Creed III", img: 'pic/ac3.jpg', link: '' },
  { id: 'aclib', name: "Assassin's Creed III : Liberation", img: 'pic/aclib.jpg', link: '' },
  { id: 'acblackflag', name: "Assassin's Creed IV Black Flag", img: 'pic/ac black flag.jpg', link: '' },
  { id: 'acrogue', name: "Assassin's Creed Rogue", img: 'pic/ac rogue.jpg', link: '' },
  { id: 'acunity', name: "Assassin's Creed Unity", img: 'pic/ac unity.jpg', link: '' },
  { id: 'acsyndicate', name: "Assassin's Creed Syndicate", img: 'pic/ac syndicate.jpg', link: '' },
  { id: 'beyond', name: 'Beyond Two Souls', img: 'pic/beyond.jpg', link: '' },
  { id: 'bro', name: 'Brothers: A Tale Of Two Sons', img: 'pic/bro.jpg', link: '' },
  { id: 'codmw1', name: 'Call of Duty 4 : Modern Warfare', img: 'pic/cod4.jpg', link: '' },
  { id: 'codmw2', name: 'Call of Duty Modern Warfare 2', img: 'pic/cod mw2.jpg', link: '' },
  { id: 'codmw3', name: 'Call of Duty Modern Warfare 3', img: 'pic/cod mw3.jpg', link: '' },
  { id: 'codghost', name: 'Call of Duty Ghost', img: 'pic/cod ghost.jpg', link: '' },
  { id: 'codaw', name: 'Call of Duty Advanced Warfare', img: 'pic/codaw.jpg', link: '' },
  { id: 'codbo1', name: 'Call of Duty Black Ops', img: 'pic/codbo1.jpg', link: '' },
  { id: 'expedition33', name: 'Clair Obscur : Expedition 33', img: 'pic/expedition33.jpg', link: '' },
  { id: 'control', name: 'Control', img: 'pic/control.jpg', link: '' },
  { id: 'dbh', name: 'Detroit Become A Human', img: 'pic/dbh.jpg', link: '' },
  { id: 'dishonored', name: 'Dishonored', img: 'pic/dishonored.jpg', link: '' },
  { id: 'dishonored2', name: 'Dishonored 2', img: 'pic/dishonored 2.jpg', link: '' },
  { id: 'dishonored3', name: 'Dishonored Death Of The Outsider', img: 'pic/ddoto.jpg', link: '' },
  { id: 'dl', name: 'Dying Light', img: 'pic/dl.jpg', link: '' },
  { id: 'dl2', name: 'Dying Light 2', img: 'pic/dl2.jpg', link: '' },
  { id: 'dltb', name: 'Dying Light The Beast', img: 'pic/dltb.jpg', link: '' },
  { id: 'fc4', name: 'Far Cry 4', img: 'pic/far cry 4.jpg', link: '' },
  { id: 'fc5', name: 'Far Cry 5', img: 'pic/far cry 5.jpg', link: '' },
  { id: 'got', name: 'Ghost Of Tsushima', img: 'pic/got.jpg', link: '' },
  { id: 'gow1', name: 'God Of War I', img: 'pic/gow1.jpg', link: '' },
  { id: 'gow2', name: 'God Of War II', img: 'pic/gow2.jpg', link: '' },
  { id: 'gow3', name: 'God Of War III', img: 'pic/gow3.jpg', link: '' },
  { id: 'gow4', name: 'God Of War', img: 'pic/gow4.jpg', link: '' },
  { id: 'gowr', name: 'God Of War Ragnarok', img: 'pic/gowr.jpg', link: '' },
  { id: 'gta3', name: 'Grand Theft Auto III', img: 'pic/gta3.jpg', link: '' },
  { id: 'gtavc', name: 'Grand Theft Auto Vice City', img: 'pic/gtavc.jpg', link: '' },
  { id: 'gtasa', name: 'Grand Theft Auto San Andreas', img: 'pic/gtasa.jpg', link: '' },
  { id: 'gtaiv', name: 'Grand Theft Auto IV', img: 'pic/gta4.jpg', link: '' },
  { id: 'gtav', name: 'Grand Theft Auto V', img: 'pic/Gta 5.jpg', link: '' },
  { id: 'heavyrain', name: 'Heavy Rain', img: 'pic/heavy rain.jpg', link: '' },
  { id: 'hb1', name: "Hellblade Senua's Sacrifice", img: 'pic/hb1.jpg', link: '' },
  { id: 'hb2', name: "Hellblade II Senua's Saga", img: 'pic/hb2.jpg', link: '' },
  { id: 'hitman2', name: 'Hitman 2: Silent Assassin', img: 'pic/hitman 2 silent assassin.jpg', link: '' },
  { id: 'hitmanabs', name: 'Hitman Absolution', img: 'pic/hitman absolution.jpg', link: '' },
  { id: 'indiana', name: 'Indiana Jones And The Great Circle', img: 'pic/indiana.jpg', link: '' },
  { id: 'itttwo', name: 'It Takes Two', img: 'pic/itttwo.jpg', link: '' },
  { id: 'lbp1', name: 'Little Big Planet', img: 'pic/lbp1.jpg', link: '' },
  { id: 'lbp2', name: 'Little Big Planet 2', img: 'pic/lbp2.jpg', link: '' },
  { id: 'ln1', name: 'Little Nightmares', img: 'pic/ln1.jpg', link: '' },
  { id: 'ln2', name: 'Little Nightmares 2', img: 'pic/ln2.jpg', link: '' },
  { id: 'ln3', name: 'Little Nightmares 3', img: 'pic/Little Nightmares 3.jpg', link: '' },
  { id: 'mafia1', name: 'Mafia The Definitive Edition', img: 'pic/mafia 1.jpg', link: '' },
  { id: 'mafia2', name: 'Mafia II', img: 'pic/mafia 2.jpg', link: '' },
  { id: 'nfsmw', name: 'Need For Speed: Most Wanted', img: 'pic/nfsmw.jpg', link: '' },
  { id: 'nfsu2', name: 'Need For Speed: Underground 2', img: 'pic/nfsu2.jpg', link: '' },
  { id: 'nfsrun', name: 'Need For Speed: The Run', img: 'pic/nfs the run.jpg', link: '' },
  { id: 'outlast', name: 'Outlast', img: 'pic/outlast.jpg', link: '' },
  { id: 'outlast2', name: 'Outlast II', img: 'pic/outlast2.jpg', link: '' },
  { id: 'pop', name: 'Prince Of Persia : The Forgotten Sands', img: 'pic/pop.jpg', link: '' },
  { id: 'Reanimal', name: 'Reanimal', img: 'pic/REANIMAL.jpg', link: '' },
  { id: 'rdr1', name: 'Red Dead Redemption', img: 'pic/rdr1.jpg', link: '' },
  { id: 'rdr2', name: 'Red Dead Redemption II', img: 'pic/rdr2.jpg', link: '' },
  { id: 're2', name: 'Resident Evil 2', img: 'pic/re2.jpg', link: '' },
  { id: 're3', name: 'Resident Evil 3', img: 'pic/re3.jpg', link: '' },
  { id: 're4', name: 'Resident Evil 4', img: 'pic/re4.jpg', link: '' },
  { id: 're7', name: 'Resident Evil Biohazard', img: 'pic/re7.jpg', link: '' },
  { id: 're8', name: 'Resident Evil Village', img: 'pic/re8.jpg', link: '' },
  { id: 're9', name: 'Resident Evil Requiem', img: 'pic/re9.jpg', link: '' },
  { id: 'sh2', name: 'Silent Hill 2 Remake', img: 'pic/sh2.jpg', link: '' },
  { id: 'shf', name: 'Silent Hill f', img: 'pic/shf.jpg', link: '' },
  { id: 'sev2', name: 'Sniper Elite V2', img: 'pic/sev2.jpg', link: '' },
  { id: 'splitfiction', name: 'Split Fiction', img: 'pic/split fiction.jpg', link: '' },
  { id: 'stray', name: 'Stray', img: 'pic/Stray.jpg', link: '' },
  { id: 'tew', name: 'The Evil Within', img: 'pic/tew.jpg', link: '' },
  { id: 'tew2', name: 'The Evil Within 2', img: 'pic/tew2.jpg', link: '' },
  { id: 'tlou1', name: 'The Last Of Us Part I', img: 'pic/tlou1.jpg', link: '' },
  { id: 'tlou2', name: 'The Last Of Us Part II', img: 'pic/tlou2.jpg', link: '' },
  { id: 'witcher3', name: 'The Witcher 3 Wild Hunt', img: 'pic/the witcher.jpg', link: '' },
  { id: 'tr2013', name: 'Tomb Raider', img: 'pic/tr2013.jpg', link: '' },
  { id: 'rotr', name: 'Rise Of The Tomb Raider', img: 'pic/rotr.jpg', link: '' },
  { id: 'sottr', name: 'Shadow Of The Tomb Raider', img: 'pic/sottr.jpg', link: '' },
  { id: 'uncharted1', name: "Uncharted : Drake's Fortune", img: 'pic/u1.jpg', link: '' },
  { id: 'uncharted2', name: 'Uncharted 2: Among Thieves', img: 'pic/u2.jpg', link: '' },
  { id: 'uncharted3', name: "Uncharted 3: Drake's Deception", img: 'pic/u3.jpg', link: '' },
  { id: 'uncharted4', name: "Uncharted 4: A Thief's End", img: 'pic/uncharted4.jpg', link: '' },
  { id: 'uncharted5', name: 'Uncharted: The Lost Legacy', img: 'pic/uncharted5.jpg', link: '' },
  { id: 'ud', name: 'Until Dawn', img: 'pic/Untildawn.jpg', link: '' },
  { id: 'watchdogs', name: 'Watch Dogs', img: 'pic/watch dogs.jpg', link: '' },
];

// ===== DOM REFS =====
const gallery = document.getElementById('galleryContainer');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');
const resetBtn = document.getElementById('resetBtn');
const randomBtn = document.getElementById('randomGameBtn');
const viewToggle = document.getElementById('viewToggle');
const themeToggle = document.getElementById('themeToggle');
const exportBtn = document.getElementById('exportBtn');
const importBtn = document.getElementById('importBtn');
const fileInput = document.getElementById('fileInput');
const modal = document.getElementById('randomGameModal');
const closeModal = modal.querySelector('.close');
const randomName = document.getElementById('randomGameName');
const randomImg = document.getElementById('randomGameImg');
const randomMsg = document.getElementById('randomGameMsg');
const goBtn = document.getElementById('goToGameBtn');
const reselectBtn = document.getElementById('reselectBtn');

// ===== ADD GAME MODAL REFS =====
const addGameBtn = document.getElementById('addGameBtn');
const addGameModal = document.getElementById('addGameModal');
const closeAddModal = document.getElementById('closeAddModal');
const cancelAddBtn = document.getElementById('cancelAddBtn');
const addGameForm = document.getElementById('addGameForm');
const newGameName = document.getElementById('newGameName');
const newGameImg = document.getElementById('newGameImg');
const newGameLink = document.getElementById('newGameLink');
const generatedCode = document.getElementById('generatedCode');
const codeOutput = document.getElementById('codeOutput');
const copyCodeBtn = document.getElementById('copyCodeBtn');

let currentFilter = 'all';
let currentSearch = '';
let currentView = 'grid';
let currentRandomCard = null;

// ===== TOAST SYSTEM =====
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 400); }, 2800);
}

// ===== GENERATE UNIQUE ID =====
function generateId(name) {
  return name.toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .substring(0, 20) + Math.random().toString(36).substring(2, 6);
}

// ===== DELETE GAME =====
function deleteGame(gameId, gameName) {
  if (!confirm(`Are you sure you want to delete "${gameName}"?`)) return;
  
  // Remove from data array
  GAMES_DATA = GAMES_DATA.filter(g => g.id !== gameId);
  
  // Remove from localStorage
  localStorage.removeItem('rating_' + gameId);
  localStorage.removeItem('note_' + gameId);
  localStorage.removeItem('status_' + gameId);
  
  // Save updated data
  localStorage.setItem('gamesData', JSON.stringify(GAMES_DATA));
  
  // Re-render
  applyFilters();
  showToast(`🗑️ "${gameName}" deleted!`, 'success');
}

// ===== ADD GAME LOGIC =====
addGameBtn.addEventListener('click', () => {
  addGameModal.style.display = 'flex';
  generatedCode.style.display = 'none';
  addGameForm.reset();
});

function closeAddGameModal() {
  addGameModal.style.display = 'none';
}

closeAddModal.addEventListener('click', closeAddGameModal);
cancelAddBtn.addEventListener('click', closeAddGameModal);
addGameModal.addEventListener('click', (e) => {
  if (e.target === addGameModal) closeAddGameModal();
});

addGameForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const name = newGameName.value.trim();
  const img = newGameImg.value.trim();
  const link = newGameLink.value.trim();
  
  if (!name || !img) {
    showToast('Please fill in Name and Image URL!', 'error');
    return;
  }
  
  // Create new game object
  const newGame = {
    id: generateId(name),
    name: name,
    img: img,
    link: link || ''
  };
  
  // Add to data array
  GAMES_DATA.push(newGame);
  
  // Sort alphabetically
  GAMES_DATA.sort((a, b) => a.name.localeCompare(b.name));
  
  // Save to localStorage
  localStorage.setItem('gamesData', JSON.stringify(GAMES_DATA));
  
  // Re-render
  applyFilters();
  
  // Generate code for the new game
  generateCode(newGame);
  
  showToast(`✅ "${name}" added successfully!`, 'success');
});

function generateCode(game) {
  const code = `{ id: '${game.id}', name: '${game.name}', img: '${game.img}', link: '${game.link}' },`;
  codeOutput.textContent = `// Add this line to your GAMES_DATA array (alphabetical position):\n${code}`;
  generatedCode.style.display = 'block';
}

copyCodeBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(codeOutput.textContent).then(() => {
    showToast('Code copied to clipboard!', 'success');
  }).catch(() => {
    const range = document.createRange();
    range.selectNode(codeOutput);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    document.execCommand('copy');
    showToast('Code copied!', 'success');
  });
});

// ===== RENDER GALLERY =====
function renderGallery() {
  gallery.innerHTML = '';
  let visibleCount = 0;

  GAMES_DATA.forEach(game => {
    const rating = parseInt(localStorage.getItem('rating_' + game.id)) || 0;
    const status = localStorage.getItem('status_' + game.id) || '';
    const note = localStorage.getItem('note_' + game.id) || '';

    // Filter logic
    if (currentFilter === '5' && rating !== 5) return;
    if (currentFilter === '4' && rating < 4) return;
    if (currentFilter === 'playing' && status !== 'playing') return;
    if (currentFilter === 'completed' && status !== 'completed') return;

    // Search logic
    if (currentSearch && !game.name.toLowerCase().includes(currentSearch.toLowerCase())) return;

    visibleCount++;

    const card = document.createElement('div');
    card.className = 'game';
    card.dataset.id = game.id;
    card.dataset.link = game.link || '';
    if (rating === 5) card.classList.add('gold-card');

    // ---- Delete Button ----
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
    deleteBtn.title = 'Delete this game';
    deleteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      e.preventDefault();
      deleteGame(game.id, game.name);
    });
    card.appendChild(deleteBtn);

    // ---- Image & Name ----
    const linkWrapper = document.createElement('a');
    linkWrapper.href = game.link || '#';
    linkWrapper.target = game.link ? '_blank' : '';
    linkWrapper.style.textDecoration = 'none';
    linkWrapper.style.color = 'inherit';
    linkWrapper.style.display = 'flex';
    linkWrapper.style.flexDirection = 'column';
    linkWrapper.style.flex = '1';

    const img = document.createElement('img');
    img.src = game.img;
    img.alt = game.name;
    img.loading = 'lazy';
    img.onerror = function() { this.src = 'https://via.placeholder.com/300x450/222/666?text=No+Image'; };

    const p = document.createElement('p');
    p.textContent = game.name;

    linkWrapper.appendChild(img);
    linkWrapper.appendChild(p);
    card.appendChild(linkWrapper);

    // ---- Stars ----
    const starsDiv = document.createElement('div');
    starsDiv.className = 'stars';
    for (let i = 1; i <= 5; i++) {
      const star = document.createElement('span');
      star.dataset.rate = i;
      star.textContent = '★';
      if (i <= rating) star.classList.add('active');
      starsDiv.appendChild(star);
    }
    card.appendChild(starsDiv);

    // ---- Status Select ----
    const statusSelect = document.createElement('select');
    statusSelect.className = 'status-select';
    statusSelect.innerHTML = `
      <option value="">Status</option>
      <option value="playing" ${status === 'playing' ? 'selected' : ''}>⏳ Playing</option>
      <option value="completed" ${status === 'completed' ? 'selected' : ''}>✅ Completed</option>
      <option value="hold" ${status === 'hold' ? 'selected' : ''}>📅 On Hold</option>
      <option value="dropped" ${status === 'dropped' ? 'selected' : ''}>❌ Dropped</option>
    `;
    statusSelect.addEventListener('change', (e) => {
      const val = e.target.value;
      localStorage.setItem('status_' + game.id, val);
      updateStats();
      applyFilters();
      showToast(`Status updated for "${game.name}"`, 'info');
    });
    card.appendChild(statusSelect);

    // ---- Note ----
    const noteDiv = document.createElement('div');
    noteDiv.className = 'game-note';
    noteDiv.textContent = note || '✏️ Add note...';
    noteDiv.addEventListener('click', () => {
      const input = noteDiv.nextElementSibling;
      if (input) {
        input.classList.toggle('active');
        if (input.classList.contains('active')) input.focus();
      }
    });

    const noteInput = document.createElement('input');
    noteInput.className = 'game-note-input';
    noteInput.type = 'text';
    noteInput.placeholder = 'Write your note...';
    noteInput.value = note;
    noteInput.addEventListener('blur', () => {
      const val = noteInput.value.trim();
      localStorage.setItem('note_' + game.id, val);
      noteDiv.textContent = val || '✏️ Add note...';
      noteInput.classList.remove('active');
      showToast('Note saved!', 'success');
    });
    noteInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') noteInput.blur();
    });

    card.appendChild(noteDiv);
    card.appendChild(noteInput);

    // ---- Badge for new games (last 7 days) ----
    const idx = GAMES_DATA.indexOf(game);
    if (idx < 5 && !localStorage.getItem('rating_' + game.id) && !localStorage.getItem('status_' + game.id)) {
      const badge = document.createElement('span');
      badge.className = 'badge badge-new';
      badge.textContent = 'NEW';
      card.style.position = 'relative';
      card.appendChild(badge);
    }

    gallery.appendChild(card);
  });

  // Update "no results" message
  if (visibleCount === 0) {
    const empty = document.createElement('div');
    empty.style.cssText = 'grid-column:1/-1; text-align:center; padding:60px 0; color:var(--text-secondary); font-size:18px;';
    empty.innerHTML = '🔍 No games match your filters.';
    gallery.appendChild(empty);
  }

  updateStats();
}

// ===== HIGHLIGHT STARS =====
function highlightStars(card, rating) {
  const stars = card.querySelectorAll('.stars span');
  stars.forEach(star => {
    const rate = parseInt(star.dataset.rate);
    star.classList.toggle('active', rate <= rating);
  });
  card.classList.toggle('gold-card', rating === 5);
}

// ===== STATS =====
function updateStats() {
  let total = 0, sum = 0, perfect = 0, completed = 0, playing = 0;
  GAMES_DATA.forEach(game => {
    const rating = parseInt(localStorage.getItem('rating_' + game.id)) || 0;
    const status = localStorage.getItem('status_' + game.id) || '';
    if (rating > 0) { total++; sum += rating; }
    if (rating === 5) perfect++;
    if (status === 'completed') completed++;
    if (status === 'playing') playing++;
  });
  document.getElementById('totalGames').textContent = GAMES_DATA.length;
  document.getElementById('avgRating').textContent = total > 0 ? (sum / total).toFixed(1) : '0.0';
  document.getElementById('perfectGames').textContent = perfect;
  document.getElementById('completedGames').textContent = completed;
  document.getElementById('playingGames').textContent = playing;
}

// ===== APPLY FILTERS =====
function applyFilters() {
  renderGallery();
}

// ===== SEARCH =====
searchInput.addEventListener('input', (e) => {
  currentSearch = e.target.value;
  applyFilters();
});

// ===== FILTER BUTTONS =====
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    applyFilters();
  });
});

// ===== STAR CLICK (delegated) =====
gallery.addEventListener('click', (e) => {
  const star = e.target.closest('.stars span');
  if (!star) return;
  const card = star.closest('.game');
  if (!card) return;
  const rating = parseInt(star.dataset.rate);
  const id = card.dataset.id;
  localStorage.setItem('rating_' + id, rating);
  highlightStars(card, rating);
  updateStats();
  applyFilters();
  showToast(`⭐ Rated ${rating}★`, 'success');
});

// ===== RESET =====
resetBtn.addEventListener('click', () => {
  if (!confirm('Reset all ratings, notes, and statuses?')) return;
  GAMES_DATA.forEach(game => {
    localStorage.removeItem('rating_' + game.id);
    localStorage.removeItem('note_' + game.id);
    localStorage.removeItem('status_' + game.id);
  });
  applyFilters();
  showToast('All data reset!', 'info');
});

// ===== VIEW TOGGLE =====
viewToggle.addEventListener('click', () => {
  const isGrid = gallery.classList.toggle('grid-view');
  gallery.classList.toggle('list-view', !isGrid);
  viewToggle.innerHTML = isGrid ? '<i class="fas fa-list"></i>' : '<i class="fas fa-th"></i>';
  localStorage.setItem('viewMode', isGrid ? 'grid' : 'list');
});

// ===== THEME TOGGLE =====
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  const isLight = document.body.classList.contains('light-mode');
  themeToggle.innerHTML = isLight ? '<i class="fas fa-sun"></i> Light' : '<i class="fas fa-moon"></i> Dark';
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// ===== RANDOM GAME =====
function pickRandomGame() {
  const cards = document.querySelectorAll('.game');
  if (!cards.length) return;
  const idx = Math.floor(Math.random() * cards.length);
  currentRandomCard = cards[idx];
  const name = currentRandomCard.querySelector('p')?.textContent || 'Unknown';
  const imgSrc = currentRandomCard.querySelector('img')?.src || '';
  randomName.textContent = name;
  randomImg.src = imgSrc;
  randomMsg.textContent = '✨ today\'s suggestion';
  goBtn.dataset.link = currentRandomCard.dataset.link || '';
}

randomBtn.addEventListener('click', () => {
  pickRandomGame();
  modal.style.display = 'flex';
});

closeModal.addEventListener('click', () => { modal.style.display = 'none'; });
window.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });

goBtn.addEventListener('click', () => {
  const link = goBtn.dataset.link || '';
  if (link && link !== '#') {
    window.open(link, '_blank');
  } else {
    showToast('No walkthrough link available.', 'error');
  }
});

reselectBtn.addEventListener('click', pickRandomGame);

// ===== EXPORT =====
exportBtn.addEventListener('click', () => {
  const data = {};
  GAMES_DATA.forEach(game => {
    data[game.id] = {
      rating: localStorage.getItem('rating_' + game.id) || '',
      note: localStorage.getItem('note_' + game.id) || '',
      status: localStorage.getItem('status_' + game.id) || '',
    };
  });
  const fullData = { games: GAMES_DATA, userData: data };
  const blob = new Blob([JSON.stringify(fullData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'game-vault-full-backup.json';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Data exported!', 'success');
});

// ===== IMPORT =====
importBtn.addEventListener('click', () => fileInput.click());
fileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const fullData = JSON.parse(ev.target.result);
      if (fullData.games) {
        GAMES_DATA = fullData.games;
        localStorage.setItem('gamesData', JSON.stringify(GAMES_DATA));
      }
      if (fullData.userData) {
        Object.keys(fullData.userData).forEach(id => {
          if (fullData.userData[id].rating) localStorage.setItem('rating_' + id, fullData.userData[id].rating);
          if (fullData.userData[id].note) localStorage.setItem('note_' + id, fullData.userData[id].note);
          if (fullData.userData[id].status) localStorage.setItem('status_' + id, fullData.userData[id].status);
        });
      }
      applyFilters();
      showToast('Data imported successfully!', 'success');
    } catch (err) {
      showToast('Invalid file format.', 'error');
    }
  };
  reader.readAsText(file);
  fileInput.value = '';
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
  if (e.key === '' || e.key === '') resetBtn.click();
  if (e.key === '' || e.key === '') randomBtn.click();
  if (e.key === '' || e.key === '') { e.preventDefault(); searchInput.focus(); }
  if (e.key === 'Escape') { 
    modal.style.display = 'none'; 
    addGameModal.style.display = 'none';
  }
  if ((e.ctrlKey || e.metaKey) && e.key === 'a') { 
    e.preventDefault(); 
    addGameBtn.click(); 
  }
  if (e.key === 'Delete' || e.key === 'D') {
    // Delete selected game (if any card is hovered)
    const hovered = document.querySelector('.game:hover');
    if (hovered) {
      const id = hovered.dataset.id;
      const name = hovered.querySelector('p')?.textContent || '';
      deleteGame(id, name);
    }
  }
});

// ===== LOAD SAVED DATA =====
function loadSavedData() {
  const saved = localStorage.getItem('gamesData');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        GAMES_DATA = parsed;
      }
    } catch (e) {}
  }
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  loadSavedData();
  
  // Load theme
  if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-mode');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i> Light';
  }
  // Load view
  if (localStorage.getItem('viewMode') === 'list') {
    gallery.classList.remove('grid-view');
    gallery.classList.add('list-view');
    viewToggle.innerHTML = '<i class="fas fa-th"></i>';
  }
  renderGallery();
  showToast('🎮 Welcome to Game Vault! Hover a card and click 🗑️ to delete.', 'info');
});