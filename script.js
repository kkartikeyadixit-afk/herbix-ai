// ================= Demo dataset (same real research as before) =================
const medicineDatabase = {
  aspirin: {
    displayName: 'Aspirin',
    aliases: ['aspirin', 'disprin', 'ecosprin'],
    plant: { name: 'Willow Bark', sci: 'Salix alba' },
    compound: 'Salicin',
    use: 'Pain relief, fever reduction, anti-inflammatory, low-dose blood thinning.',
    effect: 'Chewed or brewed as tea for pain and fever — its salicin is the natural precursor modern aspirin is modeled on.',
    alternatives: [
      {
        name: 'Ginger', sci: 'Zingiber officinale',
        effect: 'Mild anti-inflammatory and pain relief, used for joint discomfort and nausea.',
        evidence: { level: 'Moderate',
          summary: 'Trials show ginger extract easing pain and stiffness in osteoarthritis and menstrual pain, at times comparable to NSAIDs.',
          citations: [
            { label: 'NIH — ginger vs. mefenamic acid/ibuprofen trial', url: 'https://www.ncbi.nlm.nih.gov/books/NBK92775/' },
            { label: 'RCT on ginger and joint inflammation (2025)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12297875' }
          ] } },
      {
        name: 'Turmeric', sci: 'Curcuma longa',
        effect: 'Curcumin shows anti-inflammatory activity; used for general inflammation support.',
        evidence: { level: 'Moderate (mixed)',
          summary: 'NCCIH: evidence is promising but not definitive. Some meta-analyses show lower inflammation markers, others show no significant change.',
          citations: [
            { label: 'NCCIH — Turmeric: Usefulness and Safety', url: 'https://www.nccih.nih.gov/health/turmeric' },
            { label: 'Meta-analysis of curcumin on inflammatory markers', url: 'https://pubmed.ncbi.nlm.nih.gov/36804260/' }
          ] } }
    ]
  },
  digoxin: {
    displayName: 'Digoxin',
    aliases: ['digoxin', 'lanoxin'],
    plant: { name: 'Foxglove', sci: 'Digitalis purpurea' },
    compound: 'Digoxin (cardiac glycoside)',
    use: 'Strengthens heart contractions, regulates rhythm — used in heart failure.',
    effect: 'Long history in heart-related traditional medicine, but toxic raw — digoxin is the purified, precisely dosed form.',
    alternatives: [
      {
        name: 'Hawthorn', sci: 'Crataegus monogyna',
        effect: 'Traditional mild cardiovascular tonic, far gentler than digoxin.',
        evidence: { level: 'Moderate',
          summary: 'A Cochrane review of 14 trials found improved exercise tolerance and symptoms in mild heart failure, but no proven mortality benefit.',
          citations: [
            { label: 'NCCIH — Hawthorn: Usefulness and Safety', url: 'https://www.nccih.nih.gov/health/hawthorn' },
            { label: 'Cochrane review — Hawthorn for chronic heart failure', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11753770/' }
          ] } }
    ]
  },
  metformin: {
    displayName: 'Metformin',
    aliases: ['metformin', 'glucophage'],
    plant: { name: "French Lilac", sci: 'Galega officinalis' },
    compound: 'Guanidine derivatives',
    use: 'Lowers blood sugar — first-line for type 2 diabetes.',
    effect: 'Used in medieval Europe for diabetes-like symptoms; its guanidine compounds inspired biguanide drugs like metformin.',
    alternatives: [
      {
        name: 'Bitter Melon', sci: 'Momordica charantia',
        effect: 'Traditionally used to support healthy blood sugar levels.',
        evidence: { level: 'Limited / Conflicting',
          summary: 'Evidence is genuinely mixed — a 2024 meta-analysis found no significant effect over placebo on fasting glucose or HbA1c.',
          citations: [
            { label: 'Systematic review — effect could not be confirmed', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10808600/' },
            { label: 'Clinical review of bitter melon in T2DM', url: 'https://pubmed.ncbi.nlm.nih.gov/41017944/' }
          ] } },
      {
        name: 'Fenugreek', sci: 'Trigonella foenum-graecum',
        effect: 'Seeds traditionally used for blood sugar support.',
        evidence: { level: 'Moderate–Strong',
          summary: 'Meta-analyses consistently show significant drops in fasting glucose, post-meal glucose, and HbA1c versus control.',
          citations: [
            { label: 'Meta-analysis of 10 trials on fenugreek & glycemia', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3901758/' },
            { label: 'Updated meta-analysis of 26 RCTs (2025)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12777671' }
          ] } }
    ]
  },
  quinine: {
    displayName: 'Quinine',
    aliases: ['quinine', 'quinine sulphate'],
    plant: { name: 'Cinchona Tree', sci: 'Cinchona officinalis' },
    compound: 'Quinine (alkaloid)',
    use: 'Historic primary malaria treatment; still used for resistant cases, leg cramps.',
    effect: 'Bark used since the 1600s by Indigenous South American and later European medicine to treat malarial fevers.',
    alternatives: [
      {
        name: 'Sweet Wormwood', sci: 'Artemisia annua',
        effect: 'Source of artemisinin, behind modern antimalarial combination therapy.',
        evidence: { level: 'High (purified) · Limited (raw plant)',
          summary: 'WHO recommends purified artemisinin in combination therapy, but explicitly states raw Artemisia teas have no proven effect on malaria.',
          citations: [
            { label: 'WHO — Artemisinin resistance Q&A', url: 'https://www.who.int/news-room/questions-and-answers/item/artemisinin-resistance' },
            { label: 'WHO technical note on non-pharmaceutical Artemisia', url: 'https://cdn.who.int/media/docs/default-source/malaria/mpac-documentation/mpac-october2019-session3-non-pharmaceutical-use-artemisiae6b0c7b1-a101-4899-b590-b4da5dca9854.pdf' }
          ] } }
    ]
  },
  reserpine: {
    displayName: 'Reserpine',
    aliases: ['reserpine', 'serpasil'],
    plant: { name: 'Indian Snakeroot', sci: 'Rauwolfia serpentina' },
    compound: 'Reserpine (alkaloid)',
    use: 'Historically lowered blood pressure and managed some psychiatric conditions.',
    effect: 'Used for centuries in traditional Indian medicine to calm the nervous system and manage hypertension.',
    alternatives: [
      {
        name: 'Ashwagandha', sci: 'Withania somnifera',
        effect: 'Adaptogen used to help manage stress, often linked to blood pressure.',
        evidence: { level: 'Moderate–Strong',
          summary: 'Meta-analyses show significant reductions in stress, anxiety, and cortisol versus placebo — not a direct substitute for antihypertensives.',
          citations: [
            { label: 'Meta-analysis — Ashwagandha, stress & anxiety', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12242034/' },
            { label: 'NIH ODS — Ashwagandha fact sheet', url: 'https://ods.od.nih.gov/factsheets/Ashwagandha-HealthProfessional/' }
          ] } }
    ]
  }
};

// ================= Helpers =================
function normalize(s){ return (s || '').trim().toLowerCase(); }

function findMedicine(query){
  const q = normalize(query);
  return Object.values(medicineDatabase).find(med =>
    med.aliases.some(alias => alias === q || q.includes(alias) || alias.includes(q))
  );
}

// ================= UI elements =================
const medInput = document.getElementById('medInput');
const exploreBtn = document.getElementById('exploreBtn');
const loadingRow = document.getElementById('loadingRow');
const emptyHint = document.getElementById('emptyHint');
const resultSection = document.getElementById('resultSection');

medInput.addEventListener('keydown', e => { if (e.key === 'Enter') exploreMedicine(); });

function quickSearch(name){
  medInput.value = name;
  exploreMedicine();
}

function exploreMedicine(){
  const query = medInput.value.trim();
  if (!query){ medInput.focus(); return; }

  exploreBtn.disabled = true;
  resultSection.classList.remove('show');
  loadingRow.classList.add('show');

  setTimeout(() => {
    loadingRow.classList.remove('show');
    exploreBtn.disabled = false;

    const med = findMedicine(query);
    emptyHint.classList.add('hidden');

    if (med){
      renderResult(med);
    } else {
      renderNotFound(query);
    }
    resultSection.classList.add('show');
    resultSection.scrollIntoView({ behavior:'smooth', block:'nearest' });
  }, 900);
}

function renderResult(med){
  document.getElementById('medName').textContent = med.displayName;
  document.getElementById('useValue').textContent = med.use;
  document.getElementById('plantName').textContent = med.plant.name;
  document.getElementById('plantSci').textContent = med.plant.sci;
  document.getElementById('compoundValue').textContent = med.compound;
  document.getElementById('effectValue').textContent = med.effect;

  document.getElementById('altBlock').style.display = '';
  renderAltTabs(med.alternatives);
}

function renderAltTabs(alternatives){
  const tabsEl = document.getElementById('altTabs');
  tabsEl.innerHTML = '';
  alternatives.forEach((alt, i) => {
    const tab = document.createElement('button');
    tab.className = 'alt-tab' + (i === 0 ? ' active' : '');
    tab.textContent = alt.name;
    tab.addEventListener('click', () => {
      tabsEl.querySelectorAll('.alt-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderAltPanel(alt);
    });
    tabsEl.appendChild(tab);
  });
  renderAltPanel(alternatives[0]);
}

function renderAltPanel(alt){
  const panel = document.getElementById('altPanel');
  const ev = alt.evidence;
  const citationsHtml = ev.citations.map(c =>
    `<a href="${c.url}" target="_blank" rel="noopener noreferrer" class="alt-citation-link">${c.label} ↗</a>`
  ).join('');

  panel.innerHTML = `
    <div class="alt-panel-top">
      <span class="alt-panel-name">${alt.name}</span>
      <span class="alt-panel-sci">${alt.sci}</span>
    </div>
    <div class="ev-badge">Evidence: ${ev.level}</div>
    <div class="alt-panel-effect">${alt.effect}</div>
    <div class="alt-panel-summary">${ev.summary}</div>
    <div class="alt-citations">${citationsHtml}</div>
  `;
}

function renderNotFound(query){
  document.getElementById('medName').textContent = query;
  document.getElementById('useValue').textContent = 'Not in this demo — try Aspirin, Digoxin, Metformin, Quinine, or Reserpine.';
  document.getElementById('plantName').textContent = '—';
  document.getElementById('plantSci').textContent = '—';
  document.getElementById('compoundValue').textContent = '—';
  document.getElementById('effectValue').textContent = '—';
  document.getElementById('altBlock').style.display = 'none';
}
