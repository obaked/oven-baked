/* Scenic-only enhancements: subtle ambient animations for decorative elements */

function pulseOrb(el, scaleMin = 0.98, scaleMax = 1.06, duration = 3500){
  if (!el) return;
  el.animate([
    { transform: `scale(${scaleMin})`, opacity: 0.9 },
    { transform: `scale(${scaleMax})`, opacity: 1 },
    { transform: `scale(${scaleMin})`, opacity: 0.9 }
  ], { duration, iterations: Infinity, easing: 'ease-in-out' });
}

function driftSparks(container){
  if (!container) return;
  // create a handful of subtle spark nodes for visual interest
  for (let i=0;i<8;i++){
    const s = document.createElement('span');
    s.className = 'spark';
    s.style.left = `${Math.random()*100}%`;
    s.style.top = `${Math.random()*100}%`;
    s.style.opacity = (0.2 + Math.random()*0.4).toFixed(2);
    s.style.transform = `scale(${0.6 + Math.random()*0.9})`;
    container.appendChild(s);

    const dur = 3000 + Math.random()*4000;
    s.animate([
      { transform: `translateY(0) scale(${s.style.transform.match(/[\d.]+/)[0]})`, opacity: s.style.opacity },
      { transform: `translateY(${ -20 - Math.random()*80 }px)`, opacity: 0 }
    ], { duration: dur, iterations: Infinity, delay: Math.random()*2000 });
  }
}

document.addEventListener('DOMContentLoaded', ()=>{
  pulseOrb(document.querySelector('.ember-orb'));
  pulseOrb(document.querySelector('.ember-halo'), 1, 1.08, 4200);
  driftSparks(document.querySelector('.spark-field'));
});