// 1. Persistent Eco-Day / Cyber-Night Theme Toggle across all pages
const themeToggle = document.getElementById('themeToggle');
if (localStorage.getItem('aetheriaTheme') === 'eco-day') {
  document.body.classList.add('eco-day');
  if (themeToggle) themeToggle.textContent = '🌙 Cyber-Night Mode';
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('eco-day');
    const isDay = document.body.classList.contains('eco-day');
    localStorage.setItem('aetheriaTheme', isDay ? 'eco-day' : 'cyber-night');
    themeToggle.textContent = isDay ? '🌙 Cyber-Night Mode' : '☀ Eco-Day Mode';
  });
}

// 2. Overview Page: Peak Load Telemetry Simulator
const simulateBtn = document.getElementById('simulateBtn');
if (simulateBtn) {
  let peakActive = false;
  simulateBtn.addEventListener('click', () => {
    peakActive = !peakActive;
    document.getElementById('energyVal').textContent = peakActive ? '100.0%' : '98.4%';
    document.getElementById('aqiVal').textContent = peakActive ? '9 AQI' : '12 AQI';
    document.getElementById('transitVal').textContent = peakActive ? '1.2 min' : '1.8 min';
    document.getElementById('waterVal').textContent = peakActive ? '96.8%' : '94.2%';
    simulateBtn.textContent = peakActive ? '✓ Peak Load Balanced' : '⚡ Simulate Peak Load';
  });
}

// 3. Smart Mobility Page: Interactive Commute Estimator
function calculateCommute() {
  const distanceInput = document.getElementById('distanceInput');
  const modeSelect = document.getElementById('modeSelect');
  const commuteResult = document.getElementById('commuteResult');

  if (!distanceInput || !modeSelect || !commuteResult) return;

  const distance = parseFloat(distanceInput.value) || 15;
  const speeds = {
    hyperloop: 1150,
    maglev: 320,
    pod: 90,
    skybike: 35
  };

  const timeMins = ((distance / speeds[modeSelect.value]) * 60).toFixed(1);
  const co2Saved = (distance * 0.21).toFixed(1);
  commuteResult.innerHTML =
    `<strong>Estimated Time:</strong> ${timeMins} mins • <strong>CO2 Saved:</strong> ${co2Saved} kg`;
}

// 4. Citizen Portal Page: Live Proposal Ledger (Saved in localStorage)
const citizenForm = document.getElementById('citizenForm');
const proposalFeed = document.getElementById('proposalFeed');

if (proposalFeed) {
  const savedProposals = JSON.parse(localStorage.getItem('aetheriaProposals') || '[]');
  savedProposals.forEach((p) => {
    const item = document.createElement('div');
    item.className = 'proposal-item';
    item.innerHTML = `
      <div class="card-label">${p.category} • BY ${p.name}</div>
      <p class="sub">${p.idea}</p>
    `;
    proposalFeed.prepend(item);
  });
}

if (citizenForm && proposalFeed) {
  citizenForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('citizenName').value.trim().toUpperCase();
    const category = document.getElementById('citizenCategory').value.toUpperCase();
    const idea = document.getElementById('citizenIdea').value.trim();

    if (!name || !idea) return;

    const item = document.createElement('div');
    item.className = 'proposal-item';
    item.innerHTML = `
      <div class="card-label">${category} • BY ${name}</div>
      <p class="sub">${idea}</p>
    `;
    proposalFeed.prepend(item);

    const existing = JSON.parse(localStorage.getItem('aetheriaProposals') || '[]');
    existing.push({ name, category, idea });
    localStorage.setItem('aetheriaProposals', JSON.stringify(existing));

    citizenForm.reset();
  });
}

// 5. Citizen Portal Page: Urban Command Contact Form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const statusBox = document.getElementById('contactStatus');
    statusBox.style.display = 'block';
    statusBox.innerHTML = '<strong>Transmission Received:</strong> Urban Command will respond shortly.';
    contactForm.reset();
  });
}
