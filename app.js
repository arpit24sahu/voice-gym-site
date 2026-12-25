const modal=document.querySelector('#earlyAccess');
const openers=document.querySelectorAll('[data-open-early]');
const close=document.querySelector('[data-close-early]');
const form=document.querySelector('#earlyForm');
function openModal(){if(modal){modal.classList.add('open');modal.setAttribute('aria-hidden','false');const input=modal.querySelector('input');if(input)input.focus();}}
function closeModal(){if(modal){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');}}
openers.forEach(button=>button.addEventListener('click',openModal));
if(close)close.addEventListener('click',closeModal);
if(modal)modal.addEventListener('click',event=>{if(event.target===modal)closeModal();});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeModal();});
if(form){form.addEventListener('submit',async event=>{event.preventDefault();const email=form.querySelector('input[type=email]').value.trim();const status=document.querySelector('#formStatus');const endpoint=form.dataset.endpoint.trim();
if(endpoint){status.textContent='Sending your request.';try{const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,source:'voicegym ios early access'})});if(!response.ok)throw new Error('Request failed');status.textContent='You are on the iOS early access list.';form.reset();}catch(error){status.textContent='The form could not send. Please use the email link below.';}return;}
const subject=encodeURIComponent('Voice Gym iOS early access');
const body=encodeURIComponent('Please add me to the Voice Gym iOS early access list. My email is '+email+'.');
status.textContent='Opening your email app. Your request is sent only when you press send there.';
window.location.href='mailto:arpit24sahu@gmail.com?subject='+subject+'&body='+body;});}
