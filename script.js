'use strict';
const menuIcon = document.getElementById('menuIcon');
const navLinks = document.getElementById('navLinks');
function closeMenu() { navLinks.classList.remove('active'); menuIcon.setAttribute('aria-expanded', 'false'); }
menuIcon.addEventListener('click', () => { const open = navLinks.classList.toggle('active'); menuIcon.setAttribute('aria-expanded', String(open)); });
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const typingText = document.getElementById('typingText');
const words = ['Gameplay Systems', 'Mobile Game Development', 'Multiplayer & Networking', 'AR / Mixed Reality', 'Sensor-driven Experiences', 'AI Integration & ML Learning'];
let wordIndex = 0, charIndex = 0, deleting = false;
function typeEffect() { const word = words[wordIndex]; charIndex += deleting ? -1 : 1; typingText.textContent = word.substring(0, charIndex); let speed = deleting ? 35 : 65; if (!deleting && charIndex === word.length) { speed = 1500; deleting = true; } else if (deleting && charIndex === 0) { deleting = false; wordIndex = (wordIndex + 1) % words.length; speed = 250; } setTimeout(typeEffect, speed); }
if (!reducedMotion) typeEffect();
const buttons = [...document.querySelectorAll('.filter-btn')];
const cards = [...document.querySelectorAll('.project-card')];
const search = document.getElementById('projectSearch');
let selected = 'all';
function updateProjects() { const query = search.value.trim().toLowerCase(); let count = 0; cards.forEach(card => { const visible = (selected === 'all' || card.dataset.category.split(' ').includes(selected)) && card.textContent.toLowerCase().includes(query); card.hidden = !visible; if (visible) count++; }); document.getElementById('projectCount').textContent = `Showing ${count} of ${cards.length} projects`; document.getElementById('emptyState').hidden = count !== 0; }
buttons.forEach(button => button.addEventListener('click', () => { selected = button.dataset.filter; buttons.forEach(btn => { const active = btn === button; btn.classList.toggle('active', active); btn.setAttribute('aria-pressed', String(active)); }); updateProjects(); })); search.addEventListener('input', updateProjects); updateProjects();
function enableImage(img, fallback) { const show = () => { if (img.naturalWidth) { img.hidden = false; if (fallback) fallback.hidden = true; } }; img.addEventListener('load', show); if (img.complete) show(); img.addEventListener('error', () => { img.hidden = true; if (fallback) fallback.hidden = false; }); }
enableImage(document.getElementById('profilePhoto'), document.getElementById('photoFallback'));
document.querySelectorAll('.art img').forEach(img => enableImage(img));
if ('IntersectionObserver' in window && !reducedMotion) { const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('active'); observer.unobserve(entry.target); } }), { threshold: 0.08 }); document.querySelectorAll('.section-head,.skill,.timeline article,.about-grid').forEach(el => { el.classList.add('will-reveal'); observer.observe(el); }); }
