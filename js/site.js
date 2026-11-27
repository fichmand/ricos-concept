// Paste a form service URL here (e.g. Formspree) to receive requests by email.
const FORM_ENDPOINT = "";
const EMAIL = "";
const PHONE = "+18289796383";
(function(){
  const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
  menu&&menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open')));
  document.querySelectorAll('.garland svg').forEach(svg=>{
    const draw=()=>{const w=svg.clientWidth||1200,span=190;let h='';
      for(let x=0;x<w;x+=span){h+=`<path d="M${x} 8 Q${x+span/2} 34 ${x+span} 8" fill="none" stroke="#4a3a58"/>`;}
      for(let x=6;x<w;x+=17){const t=(x%span)/span,y=8+52*t*(1-t);h+=`<circle cx="${x}" cy="${y+3}" r="2.4"/>`;
        if(x%51<17)h+=`<circle cx="${x+4}" cy="${y+13}" r="1.5"/>`;}
      svg.innerHTML=h};
    draw();addEventListener('resize',draw);addEventListener('hashchange',draw);
  });
  const d=new Date(),today=new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
  document.querySelectorAll('input[type=date]').forEach(i=>i.min=today);
  const form=document.getElementById('book-form');if(!form)return;
  const prefill=s=>new URLSearchParams(s).forEach((v,k)=>{if(v&&form.elements[k])form.elements[k].value=v});
  prefill(location.search);
  window.ricoPrefill=prefill;
  const result=document.getElementById('result'),err=document.getElementById('form-error');
  form.addEventListener('submit',async e=>{
    e.preventDefault();err.textContent='';
    const f=Object.fromEntries(new FormData(form));
    if(!f.name.trim()||!f.phone.trim()||!f.date){err.textContent='Add your name, phone number and event date.';form.reportValidity();return}
    if(f.date<today){err.textContent='Choose a date from today onward.';return}
    if(!form.reportValidity())return;
    const text=`Reservation request for Rico's\nName: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email||'-'}\nEvent: ${f.type||'Not chosen'}\nDate: ${f.date}\nGuests: ${f.guests||'-'}\nNotes: ${f.notes||'-'}`;
    let sent=false;
    if(FORM_ENDPOINT){try{const r=await fetch(FORM_ENDPOINT,{method:'POST',headers:{Accept:'application/json'},body:new FormData(form)});sent=r.ok}catch(_){}}
    result.querySelector('h2').textContent=sent?'Request sent':'One more step: send your request';
    result.querySelector('.msg').textContent=sent?"Rico's will contact you about your date. It is not reserved until they confirm.":"Nothing has been sent yet. Text these details to Rico's, or copy them and call. Your date is not reserved until the venue confirms.";
    result.querySelector('pre').textContent=text;
    result.querySelector('.mail').href=`mailto:${EMAIL}?subject=${encodeURIComponent('Reservation request: '+f.date)}&body=${encodeURIComponent(text)}`;
    result.querySelector('.sms').href=`sms:${PHONE}?&body=${encodeURIComponent(text)}`;
    result.querySelector('.send').hidden=sent;
    form.hidden=true;result.hidden=false;result.focus();
  });
  result.querySelector('.copy').addEventListener('click',async e=>{
    try{await navigator.clipboard.writeText(result.querySelector('pre').textContent);e.target.textContent='Copied'}
    catch(_){e.target.textContent='Select the text above to copy'}
  });
  result.querySelector('.edit').addEventListener('click',()=>{result.hidden=true;form.hidden=false});
})();
