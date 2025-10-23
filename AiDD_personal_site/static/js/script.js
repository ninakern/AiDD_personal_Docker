
// script.js — glorious confetti, validation, and a shoe-personality generator

// Load canvas-confetti via CDN (in templates), but keep helpers here
let confettiInterval = null;

function burstConfetti(intensity = 2){
  if (!window.confetti) return;
  const count = 350 * intensity;
  const defaults = { origin: { y: 0.6 } };
  
  // Burgundy-themed confetti colors
  const colors = ['#ffffff', '#ef4444', '#dc2626', '#b91c1c', '#991b1b', '#7f1d1d'];
  
  function fire(particleRatio, opts) {
    confetti(Object.assign({}, defaults, opts, {
      particleCount: Math.floor(count * particleRatio),
      colors: colors
    }));
  }
  fire(0.25, { spread: 26, startVelocity: 55 });
  fire(0.2,  { spread: 60 });
  fire(0.35, { spread: 100, decay: 0.91, scalar: 1.0 });
  fire(0.1,  { spread: 120, startVelocity: 25 });
  fire(0.1,  { spread: 120, startVelocity: 45 });
}

function startEndlessConfetti(){
  if (!window.confetti || confettiInterval) return;
  const colors = ['#ffffff', '#ef4444', '#dc2626', '#b91c1c', '#991b1b', '#7f1d1d'];
  confettiInterval = setInterval(() => {
    confetti({
      particleCount: 60,
      spread: 70,
      ticks: 200,
      origin: { y: Math.random() * 0.6, x: Math.random() },
      scalar: 1 + Math.random(),
      colors: colors
    });
  }, 300);
}

function stopEndlessConfetti(){
  if (confettiInterval){
    clearInterval(confettiInterval);
    confettiInterval = null;
  }
}

// Hat personality generator
const hats = [
  {name:"Fedora", vibe:"mysterious, sophisticated, always has a plan up their sleeve"},
  {name:"Baseball Cap", vibe:"casual, approachable, ready for any adventure"},
  {name:"Beanie", vibe:"cozy, creative, thinks outside the box"},
  {name:"Top Hat", vibe:"elegant, theatrical, makes every day feel like a special occasion"},
  {name:"Cowboy Hat", vibe:"independent, adventurous, has stories to tell"},
  {name:"Beret", vibe:"artistic, expressive, sees beauty in everything"},
  {name:"Sun Hat", vibe:"optimistic, practical, always prepared for sunny days"},
  {name:"Beanie with Pom Pom", vibe:"playful, energetic, brings joy wherever they go"},
  {name:"Newsboy Cap", vibe:"classic, reliable, has old soul wisdom"},
  {name:"Bucket Hat", vibe:"trendy, laid-back, marches to their own beat"},
  {name:"Fascinator", vibe:"dramatic, bold, unafraid to stand out"},
  {name:"Trucker Hat", vibe:"down-to-earth, hardworking, keeps it real"}
];

function generateHat(){
  const idx = Math.floor(Math.random()*hats.length);
  const out = document.getElementById('hat-output');
  const pick = hats[idx];
  out.innerHTML = `<strong>You are a: ${pick.name}</strong><br><span class="small">${pick.vibe}</span>`;
  burstConfetti(1.2);
}

// Contact form validation (progressive enhancement)
function validateContactForm(evt){
  const form = evt.target;
  const first = form.querySelector('#first_name');
  const last = form.querySelector('#last_name');
  const email = form.querySelector('#email');
  const password = form.querySelector('#password');
  const confirm = form.querySelector('#confirm_password');
  let valid = true;

  // Reset errors
  form.querySelectorAll('.error').forEach(e => e.style.display = 'none');

  if (!first.value.trim()){
    document.getElementById('err-first').style.display = 'block'; valid=false;
  }
  if (!last.value.trim()){
    document.getElementById('err-last').style.display = 'block'; valid=false;
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.value)){
    document.getElementById('err-email').style.display = 'block'; valid=false;
  }
  if (password.value.length < 8){
    document.getElementById('err-passlen').style.display = 'block'; valid=false;
  }
  if (password.value !== confirm.value){
    document.getElementById('err-passmatch').style.display = 'block'; valid=false;
  }

  if (!valid){
    evt.preventDefault();
    return false;
  }
  // celebrate success
  burstConfetti(1.5);
  return true;
}

document.addEventListener('DOMContentLoaded', () => {
  // Light on-load confetti
  setTimeout(() => burstConfetti(1.1), 600);

  // Endless confetti toggle
  const toggle = document.getElementById('confetti-toggle');
  if (toggle){
    toggle.addEventListener('click', () => {
      if (confettiInterval){ stopEndlessConfetti(); toggle.textContent = 'UNLEASH ENDLESS CONFETTI'; }
      else { startEndlessConfetti(); toggle.textContent = 'MAKE IT STOP (confetti off)'; }
    });
  }

  // Hat button
  const hatBtn = document.getElementById('hat-btn');
  if (hatBtn){ hatBtn.addEventListener('click', generateHat); }

  // Form validation
  const contactForm = document.getElementById('contact-form');
  if (contactForm){ contactForm.addEventListener('submit', validateContactForm); }
});
