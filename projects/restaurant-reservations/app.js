const form=document.getElementById('bookingForm');
const step1=document.getElementById('bookingStep1');
const step2=document.getElementById('bookingStep2');
const confirmation=document.getElementById('confirmation');
const dateInput=document.getElementById('date');
const menuToggle=document.getElementById('menuToggle');
const mainNav=document.getElementById('mainNav');
const guestCount=document.getElementById('guestCount');
const timeOptions=document.getElementById('timeOptions');
const today=new Date();
today.setMinutes(today.getMinutes()-today.getTimezoneOffset());
dateInput.min=today.toISOString().slice(0,10);
dateInput.value=today.toISOString().slice(0,10);
document.getElementById('year').textContent=new Date().getFullYear();
let guests=2;
let selectedTime='';

menuToggle.addEventListener('click',()=>{
 const open=mainNav.classList.toggle('open');
 menuToggle.setAttribute('aria-expanded',String(open));
 menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
});
mainNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
 mainNav.classList.remove('open');
 menuToggle.setAttribute('aria-expanded','false');
 menuToggle.setAttribute('aria-label','Open navigation');
}));

function updateGuests(){guestCount.textContent=String(guests);}
document.getElementById('guestMinus').addEventListener('click',()=>{guests=Math.max(1,guests-1);updateGuests();});
document.getElementById('guestPlus').addEventListener('click',()=>{guests=Math.min(8,guests+1);updateGuests();});
timeOptions.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{
 selectedTime=button.dataset.time;
 timeOptions.querySelectorAll('button').forEach(item=>{
  const active=item===button;
  item.classList.toggle('selected',active);
  item.setAttribute('aria-pressed',String(active));
 });
 document.getElementById('step1Error').textContent='';
}));
function showStep(number){
 const first=number===1;
 step1.hidden=!first;
 step2.hidden=first;
 document.querySelectorAll('.progress-step').forEach(item=>{
  const active=Number(item.dataset.progress)===number;
  item.classList.toggle('active',active);
  item.classList.toggle('complete',Number(item.dataset.progress)<number);
 });
 if(!first){
  const date=new Date(dateInput.value+'T12:00:00');
  document.getElementById('bookingSummaryPreview').textContent=date.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'})+' · '+guests+' guests · '+selectedTime;
  step2.querySelector('input[name="name"]').focus();
 }else{document.getElementById('continueBooking').focus();}
}
document.getElementById('continueBooking').addEventListener('click',()=>{
 const error=document.getElementById('step1Error');
 if(!dateInput.value||dateInput.value<dateInput.min){error.textContent='Please choose a valid date.';return;}
 if(!selectedTime){error.textContent='Choose a time that works for you.';return;}
 error.textContent='';
 showStep(2);
});
document.getElementById('backBooking').addEventListener('click',()=>showStep(1));

form.addEventListener('submit',event=>{
 event.preventDefault();
 const name=form.elements.name.value.trim();
 const phone=form.elements.phone.value.trim();
 const error=document.getElementById('step2Error');
 if(name.length<2){error.textContent='Please enter your name.';form.elements.name.focus();return;}
 if(!/^[+0-9()\\s-]{8,18}$/.test(phone)){error.textContent='Enter a valid phone number.';form.elements.phone.focus();return;}
 error.textContent='';
 const code='NM-'+Math.random().toString(36).slice(2,8).toUpperCase();
 const booking={name,phone,date:dateInput.value,guests,time:selectedTime,code,createdAt:new Date().toISOString()};
 const saved=JSON.parse(localStorage.getItem('nmTableRequests')||'[]');
 saved.push(booking);
 localStorage.setItem('nmTableRequests',JSON.stringify(saved));
 document.getElementById('bookingCode').textContent=code;
 document.getElementById('bookingSummary').textContent=booking.date+' · '+booking.time+' · '+booking.guests+' guest(s)';
 form.hidden=true;
 confirmation.hidden=false;
 confirmation.scrollIntoView({behavior:'smooth',block:'center'});
});
document.getElementById('newBooking').addEventListener('click',()=>{
 form.reset();guests=2;selectedTime='';updateGuests();
 timeOptions.querySelectorAll('button').forEach(button=>{button.classList.remove('selected');button.setAttribute('aria-pressed','false');});
 dateInput.value=today.toISOString().slice(0,10);
 form.hidden=false;confirmation.hidden=true;showStep(1);
 document.getElementById('reserve').scrollIntoView({behavior:'smooth',block:'start'});
});

if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}
 }),{threshold:.12});
 document.querySelectorAll('.intro,.menu-section,.statement,.space-section,.quote-section,.reservation-section,.visit-section').forEach(el=>{el.classList.add('reveal');observer.observe(el);});
}else{
 document.querySelectorAll('.intro,.menu-section,.statement,.space-section,.quote-section,.reservation-section,.visit-section').forEach(el=>el.classList.add('is-visible'));
}
