const form=document.getElementById('bookingForm');
const steps=[document.getElementById('bookingStep1'),document.getElementById('bookingStep2'),document.getElementById('bookingStep3')];
const confirmation=document.getElementById('confirmation');
const dateInput=document.getElementById('date');
const menuToggle=document.getElementById('menuToggle');
const mainNav=document.getElementById('mainNav');
const guestCount=document.getElementById('guestCount');
const timeOptions=document.getElementById('timeOptions');
const today=new Date();
today.setMinutes(today.getMinutes()-today.getTimezoneOffset());
const todayISO=today.toISOString().slice(0,10);
dateInput.min=todayISO;
dateInput.value=todayISO;
document.getElementById('year').textContent=new Date().getFullYear();
let guests=2,selectedTime='',selectedArea='Indoor',currentStep=1;
const progress=[...document.querySelectorAll('.progress-step')];

menuToggle.addEventListener('click',()=>{
 const open=mainNav.classList.toggle('open');
 menuToggle.setAttribute('aria-expanded',String(open));
 menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
});
mainNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
 mainNav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Open navigation');
}));
function setStep(number){
 currentStep=number;
 steps.forEach((step,index)=>{step.hidden=index!==number-1;});
 progress.forEach((item,index)=>{
  item.classList.toggle('active',index===number-1);
  item.classList.toggle('complete',index<number-1);
 });
 const focusTarget=number===1?dateInput:number===2?timeOptions.querySelector('button'):document.getElementById('guestName');
 if(focusTarget)focusTarget.focus({preventScroll:true});
}
function updateGuests(){guestCount.textContent=String(guests);}
document.getElementById('guestMinus').addEventListener('click',()=>{guests=Math.max(1,guests-1);updateGuests();});
document.getElementById('guestPlus').addEventListener('click',()=>{guests=Math.min(8,guests+1);updateGuests();});
document.getElementById('continueBooking').addEventListener('click',()=>{
 const error=document.getElementById('step1Error');
 if(!dateInput.value||dateInput.value<todayISO){error.textContent='Please choose today or a future date.';return;}
 error.textContent='';
 const date=new Date(dateInput.value+'T12:00:00');
 document.getElementById('visitSummary').textContent=date.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short',year:'numeric'})+' · '+guests+' guests';
 setStep(2);
});
timeOptions.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{
 selectedTime=button.dataset.time;
 timeOptions.querySelectorAll('button').forEach(item=>{
  const active=item===button;item.classList.toggle('selected',active);item.setAttribute('aria-pressed',String(active));
 });
 document.getElementById('step2Error').textContent='';
}));
document.getElementById('seatingOptions').querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{
 selectedArea=button.dataset.area;
 document.getElementById('seatingOptions').querySelectorAll('button').forEach(item=>{
  const active=item===button;item.classList.toggle('selected',active);item.setAttribute('aria-pressed',String(active));
 });
}));
document.getElementById('backBooking').addEventListener('click',()=>setStep(1));
document.getElementById('continueDetails').addEventListener('click',()=>{
 const error=document.getElementById('step2Error');
 if(!selectedTime){error.textContent='Please select a time to continue.';return;}
 error.textContent='';
 const date=new Date(dateInput.value+'T12:00:00');
 document.getElementById('bookingSummaryPreview').textContent=date.toLocaleDateString('en-IN',{day:'numeric',month:'short'})+' · '+guests+' guests · '+selectedTime+' · '+selectedArea;
 setStep(3);
});
document.getElementById('backTime').addEventListener('click',()=>setStep(2));
form.addEventListener('submit',event=>{
 event.preventDefault();
 const name=form.elements.name.value.trim(),phone=form.elements.phone.value.trim();
 const error=document.getElementById('step3Error');
 if(name.length<2){error.textContent='Please enter your name.';form.elements.name.focus();return;}
 if(!/^[+0-9()\s-]{8,18}$/.test(phone)){error.textContent='Please enter a valid phone number.';form.elements.phone.focus();return;}
 error.textContent='';
 const code='NM-'+Math.random().toString(36).slice(2,8).toUpperCase();
 const booking={name,phone,date:dateInput.value,guests,time:selectedTime,area:selectedArea,code,createdAt:new Date().toISOString()};
 let saved=[];try{saved=JSON.parse(localStorage.getItem('nmTableRequests')||'[]');if(!Array.isArray(saved))saved=[];}catch(e){saved=[];}
 saved.push(booking);
 try{localStorage.setItem('nmTableRequests',JSON.stringify(saved));}catch(e){}
 document.getElementById('bookingCode').textContent=code;
 document.getElementById('bookingSummary').textContent=booking.date+' · '+booking.time+' · '+booking.guests+' guests · '+booking.area;
 form.hidden=true;confirmation.hidden=false;
 progress.forEach((item,index)=>{item.classList.toggle('active',index===2);item.classList.toggle('complete',index<2);});
 confirmation.scrollIntoView({behavior:'smooth',block:'center'});
});
document.getElementById('newBooking').addEventListener('click',()=>{
 form.reset();guests=2;selectedTime='';selectedArea='Indoor';updateGuests();
 dateInput.value=todayISO;
 timeOptions.querySelectorAll('button').forEach(button=>{button.classList.remove('selected');button.setAttribute('aria-pressed','false');});
 document.querySelectorAll('#seatingOptions button').forEach(button=>{
  const active=button.dataset.area==='Indoor';button.classList.toggle('selected',active);button.setAttribute('aria-pressed',String(active));
 });
 form.hidden=false;confirmation.hidden=true;setStep(1);
 document.getElementById('reserve').scrollIntoView({behavior:'smooth',block:'start'});
});
if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}
 }),{threshold:.12});
 document.querySelectorAll('.intro,.menu-section,.statement,.space-section,.quote-section,.reservation-section,.visit-section').forEach(el=>{el.classList.add('reveal');observer.observe(el);});
}else document.querySelectorAll('.intro,.menu-section,.statement,.space-section,.quote-section,.reservation-section,.visit-section').forEach(el=>el.classList.add('is-visible'));
