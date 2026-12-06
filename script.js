const cards = document.querySelectorAll('.choice-card');
const reading = document.querySelector('#reading');
const questionWrap = document.querySelector('#questionWrap');
const optionsWrap = document.querySelector('#optionsWrap');
const formTitle = document.querySelector('#formTitle');
const formEyebrow = document.querySelector('#formEyebrow');
const form = document.querySelector('#oracleForm');
const question = document.querySelector('#question');
const options = document.querySelector('#options');
const count = document.querySelector('#count');
const answer = document.querySelector('#answer');
const answerText = document.querySelector('#answerText');
const orbStage = document.querySelector('.orb-stage');
const crystal = document.querySelector('#crystal');
let mode = 'yesno';
let timer;

function toggleFocusMode() {
  const active = document.body.classList.toggle('focus-mode');
  crystal.setAttribute('aria-expanded', String(active));
  crystal.setAttribute('aria-label', active ? 'Kristallkugel verkleinern' : 'Kristallkugel vergrößern');
}

crystal.addEventListener('click', toggleFocusMode);
crystal.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    toggleFocusMode();
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && document.body.classList.contains('focus-mode')) toggleFocusMode();
});

cards.forEach(card => card.addEventListener('click', () => {
  mode = card.dataset.mode;
  const isYesNo = mode === 'yesno';
  questionWrap.hidden = !isYesNo;
  optionsWrap.hidden = isYesNo;
  formTitle.textContent = isYesNo ? 'Was möchtest du wissen?' : 'Welche Wege liegen vor dir?';
  formEyebrow.innerHTML = isYesNo ? '<span></span> SPRICH DEINE FRAGE AUS <span></span>' : '<span></span> LEGE DEINE MÖGLICHKEITEN OFFEN <span></span>';
  answer.hidden = true;
  form.hidden = false;
  reading.classList.add('open');
  reading.scrollIntoView({behavior:'smooth',block:'center'});
  setTimeout(() => (isYesNo ? question : options).focus(), 450);
}));

question.addEventListener('input', () => count.textContent = question.value.length);
document.querySelector('#closeReading').addEventListener('click', () => {
  clearTimeout(timer);
  reading.classList.remove('open','thinking');
  orbStage.classList.remove('thinking');
});
document.querySelector('#again').addEventListener('click', () => {
  answer.hidden = true;
  form.hidden = false;
  reading.classList.remove('thinking');
  (mode === 'yesno' ? question : options).focus();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (mode === 'yesno' && !question.value.trim()) { question.focus(); question.setCustomValidity('Stelle dem Orakel zuerst eine Frage.'); question.reportValidity(); question.addEventListener('input', () => question.setCustomValidity(''), {once:true}); return; }
  const choices = options.value.split(',').map(value => value.trim()).filter(Boolean);
  if (mode === 'choose' && choices.length < 2) { options.setCustomValidity('Nenne mindestens zwei Möglichkeiten, getrennt durch Kommas.'); options.reportValidity(); options.addEventListener('input', () => options.setCustomValidity(''), {once:true}); return; }
  form.hidden = true;
  answer.hidden = true;
  reading.classList.add('thinking');
  orbStage.classList.add('thinking');
  document.querySelector('#crystal').scrollIntoView({behavior:'smooth',block:'center'});
  timer = setTimeout(() => {
    const responses = ['Ja','Nein','Unbedingt','Auf keinen Fall','Das Schicksal ist dagegen','Die Zeichen stehen günstig','Wage es', 'Wage es nicht'];
    answerText.textContent = mode === 'choose' ? choices[Math.floor(Math.random() * choices.length)] : responses[Math.floor(Math.random() * responses.length)];
    reading.classList.remove('thinking');
    orbStage.classList.remove('thinking');
    answer.hidden = false;
    answer.scrollIntoView({behavior:'smooth', block:'center'});
  }, 2000);
});
