const form=document.getElementById('bookingForm');
const step1=document.getElementById('bookingStep1');
const step2=document.getElementById('bookingStep2');
const confirmation=document.getElementById('confirmation');
const dateInput=document.getElementById('date');
const menuToggle=document.getElementById('menuToggle');
const mainNav=document.getElementById('mainNav');
const guestCount=document.getElementById('guestCount');
const timeOptions=document.getElementById('timeOptions');
const dateStrip=document.getElementById('dateStrip');
const today=new Date();
today.setHours(0,0,0,0);
const todayISO=toISODate(today);
document.getElementById('year').textContent=new Date().getFullYear();
let guests=2,selectedTime='',selectedArea='Indoor',selectedDate=todayISO;

function toISODate(date){const y=date.getFullYear(),m=String(date.getMonth()+1).padStart(2,'0'),d=String(date.getDate()).padStart(2,'0');return y+'-'+m+'-'+d;}
function renderDates(){
 dateStrip.innerHTML='';
 for(let i=0;i<10;i++){
  const d=new Date(today);d.setDate(today.getDate()+i);
  const iso=toISODate(d),button=document.createElement('button');
  button.type='button';button.className='date-option'+(iso===selectedDate?' selected':'');
  button.dataset.date=iso;button.setAttribute('aria-pressed',String(iso===selectedDate));
  const day=document.createElement('small');day.textContent=i===0?'TODAY':d.toLocaleDateString('en-IN',{weekday:'short'}).toUpperCase();
  const num=document.createElement('b');num.textContent=String(d.getDate());
  const mon=document.createElement('small');mon.textContent=d.toLocaleDateString('en-IN',{month:'short'}).toUpperCase();
  button.append(day,num,mon);
  button.addEventListener('click',()=>{selectedDate=iso;dateInput.value=iso;renderDates();document.getElementById('step1Error').textContent='';});
  dateStrip.append(button);
 }
 dateInput.value=selectedDate;
}
renderDates();
menuToggle.addEventListener('click',()=>{
 const open=mainNav.classList.toggle('open');
 menuToggle.setAttribute('aria-expanded',String(open));
 menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
});
mainNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
 mainNav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Open navigation');
}));
function updateGuests(){guestCount.textContent=String(guests);}
document.getElementById('guestMinus').addEventListener('click',()=>{guests=Math.max(1,guests-1);updateGuests();});
document.getElementById('guestPlus').addEventListener('click',()=>{guests=Math.min(8,guests+1);updateGuests();});
timeOptions.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{
 selectedTime=button.dataset.time;
 timeOptions.querySelectorAll('button').forEach(item=>{const active=item===button;item.classList.toggle('selected',active);item.setAttribute('aria-pressed',String(active));});
 document.getElementById('step1Error').textContent='';
}));
document.getElementById('seatingOptions').querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{
 selectedArea=button.dataset.area;
 document.getElementById('seatingOptions').querySelectorAll('button').forEach(item=>{const active=item===button;item.classList.toggle('selected',active);item.setAttribute('aria-pressed',String(active));});
}));
function showStep(number){
 step1.hidden=number!==1;step2.hidden=number!==2;
 document.querySelectorAll('.progress-step').forEach(item=>{
  const n=Number(item.dataset.progress);item.classList.toggle('active',n===number);item.classList.toggle('complete',n<number);
 });
 if(number===2){
  const date=new Date(selectedDate+'T12:00:00');
  document.getElementById('bookingSummaryPreview').textContent=date.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'})+' · '+guests+' guests · '+selectedTime+' · '+selectedArea;
  step2.querySelector('input[name="name"]').focus();
 }else document.getElementById('continueBooking').focus();
}
document.getElementById('continueBooking').addEventListener('click',()=>{
 const error=document.getElementById('step1Error');
 if(!selectedDate||selectedDate<todayISO){error.textContent='Choose a valid date.';return;}
 if(!selectedTime){error.textContent='Choose a time to continue.';return;}
 error.textContent='';showStep(2);
});
document.getElementById('backBooking').addEventListener('click',()=>showStep(1));
form.addEventListener('submit',event=>{
 event.preventDefault();
 const name=form.elements.name.value.trim(),phone=form.elements.phone.value.trim();
 const error=document.getElementById('step2Error');
 if(name.length<2){error.textContent='Please enter your name.';form.elements.name.focus();return;}
 if(!/^[+0-9()\s-]{8,18}$/.test(phone)){error.textContent='Enter a valid phone number.';form.elements.phone.focus();return;}
 error.textContent='';
 const code='NM-'+Math.random().toString(36).slice(2,8).toUpperCase();
 const booking={name,phone,date:selectedDate,guests,time:selectedTime,area:selectedArea,code,createdAt:new Date().toISOString()};
 let saved=[];try{saved=JSON.parse(localStorage.getItem('nmTableRequests')||'[]');if(!Array.isArray(saved))saved=[];}catch(e){saved=[];}
 saved.push(booking);localStorage.setItem('nmTableRequests',JSON.stringify(saved));
 document.getElementById('bookingCode').textContent=code;
 document.getElementById('bookingSummary').textContent=booking.date+' · '+booking.time+' · '+booking.guests+' guest(s) · '+booking.area;
 form.hidden=true;confirmation.hidden=false;
 document.querySelectorAll('.progress-step').forEach(item=>{const n=Number(item.dataset.progress);item.classList.toggle('active',n===3);item.classList.toggle('complete',n<3);});
 confirmation.scrollIntoView({behavior:'smooth',block:'center'});
});
document.getElementById('newBooking').addEventListener('click',()=>{
 form.reset();guests=2;selectedTime='';selectedArea='Indoor';selectedDate=todayISO;updateGuests();renderDates();
 timeOptions.querySelectorAll('button').forEach(button=>{button.classList.remove('selected');button.setAttribute('aria-pressed','false');});
 document.querySelectorAll('#seatingOptions button').forEach(button=>{const active=button.dataset.area==='Indoor';button.classList.toggle('selected',active);button.setAttribute('aria-pressed',String(active));});
 form.hidden=false;confirmation.hidden=true;showStep(1);
 document.getElementById('reserve').scrollIntoView({behavior:'smooth',block:'start'});
});
if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}),{threshold:.12});
 document.querySelectorAll('.intro,.menu-section,.statement,.space-section,.quote-section,.reservation-section,.visit-section').forEach(el=>{el.classList.add('reveal');observer.observe(el);});
}else document.querySelectorAll('.intro,.menu-section,.statement,.space-section,.quote-section,.reservation-section,.visit-section').forEach(el=>el.classList.add('is-visible'));
