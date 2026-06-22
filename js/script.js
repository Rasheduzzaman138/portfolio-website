const header=document.querySelector('#header');
const menuBtn=document.querySelector('#menu-btn');
const menu=document.querySelector('#nav-menu');
const navLinks=document.querySelectorAll('.nav-link');
const sections=document.querySelectorAll('main section[id]');

function closeMenu(){menu.classList.remove('open');document.body.classList.remove('menu-open');menuBtn.setAttribute('aria-expanded','false')}
menuBtn.addEventListener('click',()=>{const open=menu.classList.toggle('open');document.body.classList.toggle('menu-open',open);menuBtn.setAttribute('aria-expanded',String(open))});
navLinks.forEach(link=>link.addEventListener('click',closeMenu));
window.addEventListener('scroll',()=>{header.classList.toggle('scrolled',window.scrollY>20);let current='home';sections.forEach(section=>{if(window.scrollY>=section.offsetTop-150)current=section.id});navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')===`#${current}`))});

const observer=new IntersectionObserver((entries,obs)=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');obs.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

document.querySelector('#contact-form').addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.currentTarget);document.querySelector('#form-status').textContent=`Thank you, ${data.get('name')}! This demo form works. Connect it to Formspree, Web3Forms, EmailJS, or your backend to receive messages.`;e.currentTarget.reset()});

document.querySelectorAll('.demo').forEach(link=>link.addEventListener('click',e=>{if(link.getAttribute('href')==='#'){e.preventDefault();alert('This is a demo link. Replace # with your real URL in index.html.')}}));
window.dispatchEvent(new Event('scroll'));
