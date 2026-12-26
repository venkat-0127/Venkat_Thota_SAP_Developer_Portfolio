const menu=document.querySelector('.menu'),links=document.querySelector('#links');
menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>{const active=b===btn;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});document.querySelectorAll('.project').forEach(p=>p.hidden=btn.dataset.filter!=='all'&&p.dataset.category!==btn.dataset.filter);}));

// Send the original EmailJS notification and then the existing acknowledgment template.
const contactForm=document.querySelector('#contact-form'), sendButton=document.querySelector('#send-message'), formStatus=document.querySelector('#form-status');
let sending=false, lastSent=0;
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const showStatus=(message,state)=>{formStatus.textContent=message;formStatus.dataset.state=state;};
async function sendTemplate(templateId,params){
 const result=await fetch('https://api.emailjs.com/api/v1.0/email/send',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({service_id:emailConfig.service,template_id:templateId,user_id:emailConfig.publicKey,template_params:params})});
 if(!result.ok)throw new Error('Email service returned '+result.status);
}
contactForm.addEventListener('submit',async event=>{
 event.preventDefault();
 if(sending||!contactForm.reportValidity())return;
 if(Date.now()-lastSent<30000){showStatus('Please wait 30 seconds before sending another message.','error');return;}
 const values=new FormData(contactForm);
 if(values.get('website')){showStatus('Unable to submit the form.','error');return;}
 const params={from_name:String(values.get('from_name')).trim(),from_email:String(values.get('from_email')).trim(),message:String(values.get('message')).trim()};
 if(!params.from_name||params.message.length<5){showStatus('Please enter your name and a message of at least five characters.','error');return;}
 sending=true;sendButton.disabled=true;sendButton.textContent='Sending…';showStatus('Delivering your message…','pending');
 let primarySent=false;
 try{
  await sendTemplate(emailConfig.notification,params);primarySent=true;lastSent=Date.now();
  await delay(1250);
  await sendTemplate(emailConfig.reply,params);
  showStatus('Message sent successfully. An acknowledgment has been sent to your email.','success');contactForm.reset();
 }catch(error){
  if(primarySent){showStatus('Your message was sent, but the acknowledgment could not be delivered. Please do not resend.','warning');contactForm.reset();}
  else{showStatus('Message not sent. Please try again or use the direct email link.','error');}
 }finally{sending=false;sendButton.disabled=false;sendButton.textContent='Send message';}
});

// Accessible screenshot enlargement.
const imageDialog=document.querySelector('#image-dialog'), dialogImage=document.querySelector('#dialog-image'), dialogTitle=document.querySelector('#image-dialog-title');
let previewTrigger=null;
document.querySelectorAll('.screenshot-zoom').forEach(trigger=>trigger.addEventListener('click',()=>{
 previewTrigger=trigger;dialogImage.src=trigger.dataset.image;dialogImage.alt=trigger.querySelector('img').alt;dialogTitle.textContent=trigger.dataset.title;imageDialog.showModal();
}));
document.querySelector('#image-dialog-close').addEventListener('click',()=>imageDialog.close());
imageDialog.addEventListener('click',event=>{if(event.target===imageDialog)imageDialog.close();});
imageDialog.addEventListener('close',()=>{dialogImage.removeAttribute('src');previewTrigger?.focus();});

// Keep content immediately available without JavaScript or when reduced motion is requested.
if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}});},{threshold:.10});
 const groups=['.section-head','.work-grid .work-card','.project-grid .project','.skills-grid > .skill-tile','.publication-grid .publication','.credential-grid > article','.contact-head','.contact-layout'];
 for(const selector of groups)document.querySelectorAll(selector).forEach((element,index)=>{element.classList.add('reveal-item');element.style.setProperty('--reveal-delay',Math.min(index%3,2)*65+'ms');observer.observe(element);});
 document.documentElement.classList.add('reveal-ready');
}
