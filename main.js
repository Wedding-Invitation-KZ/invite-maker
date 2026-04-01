// Countdown timer
const target = new Date('2026-06-06T18:00:00');
function tick(){
  const diff = target - new Date();
  if(diff <= 0) return;
  document.getElementById('days').textContent  = String(Math.floor(diff/86400000)).padStart(2,'0');
  document.getElementById('hours').textContent = String(Math.floor((diff%86400000)/3600000)).padStart(2,'0');
  document.getElementById('mins').textContent  = String(Math.floor((diff%3600000)/60000)).padStart(2,'0');
}
tick(); setInterval(tick,60000);

// Reveal — бетті ашқанда БІРДЕН барлығын көрсету (ақ бет болмасын)
function revealAll(){
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('on'));
}
if(document.readyState === 'loading'){
  document.addEventListener('DOMContentLoaded', revealAll);
} else {
  revealAll();
}

// Form submit
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwInPTWoHBLxJEmkaVeMkoBAbyDxuOo59zlZ7e6xnxiGfMSNXnD1l_HH-zFpwWFVzHd/exec'; // толық URL

const cform = document.getElementById('cform');
if(cform){
  cform.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = cform.querySelector('.submit-btn');
    btn.textContent = 'Жіберілуде...';
    btn.disabled = true;

    const data = {
      name: cform.querySelector('input[type="text"]').value,
      phone: cform.querySelector('input[type="tel"]').value,
      package: cform.querySelector('select').value,
      date: cform.querySelector('input[type="date"]').value,
      message: cform.querySelector('textarea').value
    };

    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        body: JSON.stringify(data)
      });
      btn.textContent = '✓ Жіберілді! Тез хабарласамын';
      btn.style.background = '#4caf50';
      setTimeout(()=>{ btn.textContent='Жіберу →'; btn.style.background=''; btn.disabled=false; cform.reset(); }, 4000);
    } catch {
      btn.textContent = 'Қате! Қайталаңыз';
      btn.style.background = '#e53935';
      setTimeout(()=>{ btn.textContent='Жіберу →'; btn.style.background=''; btn.disabled=false; }, 3000);
    }
  });
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const t = document.querySelector(a.getAttribute('href'));
    if(t){ e.preventDefault(); t.scrollIntoView({behavior:'smooth'}); }
  });
});

// Nav shadow
window.addEventListener('scroll', ()=>{
  document.querySelector('nav')?.classList.toggle('scrolled', window.scrollY > 30);
}, {passive:true});
