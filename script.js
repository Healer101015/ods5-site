// Basic interactivity for the componentized site
document.addEventListener('click', function(e){
  // nav toggle
  if(e.target.closest('#navToggle')){
    const nav = document.querySelector('.nav-links');
    nav && nav.classList.toggle('show');
  }
  // to-top button
  if(e.target.closest('#toTop')) window.scrollTo({top:0,behavior:'smooth'});
});

// Show/hide to-top depending on scroll
window.addEventListener('scroll', function(){
  const btn = document.getElementById('toTop');
  if(window.scrollY > 300) btn.style.display = 'block';
  else btn.style.display = 'none';
});

// Simple demo for stats animation (counts to target)
function animateCount(id, target, duration=900){
  const el = document.getElementById(id);
  if(!el) return;
  let start = 0;
  const step = Math.max(1, Math.round(target / (duration/16)));
  const iv = setInterval(()=>{
    start += step;
    if(start >= target){ el.textContent = target; clearInterval(iv); }
    else el.textContent = start;
  }, 16);
}

// Attempt to animate stats after DOM loaded
window.addEventListener('load', function(){
  setTimeout(()=>{ animateCount('stat1', 128); animateCount('stat2', 42); animateCount('stat3', 26); }, 600);
});

// Simple form handler for CTA (prevents real submission)
document.addEventListener('submit', function(e){
  if(e.target && e.target.id === 'ctaForm'){
    e.preventDefault();
    const email = document.getElementById('email').value;
    alert('Obrigado! Inscrição recebida: ' + email);
    e.target.reset();
  }
});
