const nav=document.querySelector('nav'),menu=document.querySelector('#menu');
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
