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
let mode = 'yesno';
let timer;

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
  document.querySelector('#crystal').scrollIntoView({behavior:'smooth',block:'center'});
  timer = setTimeout(() => {
    const responses = ['Ja','Nein','Vielleicht','Frag später noch einmal','Das Schicksal ist unentschlossen','Die Zeichen stehen günstig','Wage es'];
    answerText.textContent = mode === 'choose' ? choices[Math.floor(Math.random() * choices.length)] : responses[Math.floor(Math.random() * responses.length)];
    reading.classList.remove('thinking');
    answer.hidden = false;
  }, 2000);
});
