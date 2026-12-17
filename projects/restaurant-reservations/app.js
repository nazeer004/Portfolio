const form=document.getElementById('bookingForm');
const steps=[document.getElementById('bookingStep1'),document.getElementById('bookingStep2'),document.getElementById('bookingStep3')];
const confirmation=document.getElementById('confirmation');
const dateInput=document.getElementById('date');
const menuToggle=document.getElementById('menuToggle');
const mainNav=document.getElementById('mainNav');
const guestCount=document.getElementById('guestCount');
const timeOptions=document.getElementById('timeOptions');
const today=new Date();today.setHours(0,0,0,0);
const todayISO=toISO(today);
let selectedDate=todayISO;
let calendarMonth=new Date(today.getFullYear(),today.getMonth(),1);
function toISO(d){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');}
dateInput.value=selectedDate;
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
 const focusTarget=number===1?document.querySelector('.calendar-day.selected')||document.getElementById('nextMonth'):number===2?timeOptions.querySelector('button'):document.getElementById('guestName');
 if(focusTarget)focusTarget.focus({preventScroll:true});
}
function renderQuickDates(){
 const wrap=document.getElementById('dateChoices');wrap.innerHTML='';
 for(let i=0;i<5;i++){
  const d=new Date(today);d.setDate(today.getDate()+i);const iso=toISO(d);
  const button=document.createElement('button');button.type='button';
  button.className='date-choice'+(selectedDate===iso?' selected':'');
  button.setAttribute('aria-pressed',String(selectedDate===iso));
  const day=document.createElement('small');day.textContent=i===0?'TODAY':d.toLocaleDateString('en-US',{weekday:'short'}).toUpperCase();
  const num=document.createElement('b');num.textContent=String(d.getDate());
  const mon=document.createElement('small');mon.textContent=d.toLocaleDateString('en-US',{month:'short'}).toUpperCase();
  button.append(day,num,mon);
  button.addEventListener('click',()=>{selectedDate=iso;dateInput.value=iso;renderQuickDates();renderCalendar();});
  wrap.append(button);
 }
}
function renderCalendar(){
 const year=calendarMonth.getFullYear(),month=calendarMonth.getMonth();
 document.getElementById('calendarMonth').textContent=calendarMonth.toLocaleDateString('en-US',{month:'long',year:'numeric'});
 const grid=document.getElementById('calendarDays');grid.innerHTML='';
 const firstDay=new Date(year,month,1).getDay(),days=new Date(year,month+1,0).getDate();
 for(let i=0;i<firstDay;i++){const blank=document.createElement('span');blank.className='calendar-empty';grid.append(blank);}
 for(let day=1;day<=days;day++){
  const date=new Date(year,month,day),iso=toISO(date),button=document.createElement('button');
  button.type='button';button.className='calendar-day'+(iso===selectedDate?' selected':'')+(iso===todayISO?' today':'');
  button.textContent=String(day);button.disabled=iso<todayISO;button.setAttribute('aria-pressed',String(iso===selectedDate));
  button.addEventListener('click',()=>{selectedDate=iso;dateInput.value=iso;renderCalendar();document.getElementById('step1Error').textContent='';});
  grid.append(button);
 }
 document.getElementById('prevMonth').disabled=year===today.getFullYear()&&month===today.getMonth();
}
document.getElementById('prevMonth').addEventListener('click',()=>{calendarMonth=new Date(calendarMonth.getFullYear(),calendarMonth.getMonth()-1,1);renderCalendar();});
document.getElementById('nextMonth').addEventListener('click',()=>{calendarMonth=new Date(calendarMonth.getFullYear(),calendarMonth.getMonth()+1,1);renderCalendar();});
renderCalendar();renderQuickDates();
document.getElementById('toggleCalendar').addEventListener('click',()=>{
 const calendar=document.getElementById('calendar'),open=calendar.hidden;
 calendar.hidden=!open;
 document.getElementById('toggleCalendar').innerHTML=open?'CLOSE CALENDAR <span>−</span>':'CHOOSE ANOTHER DATE <span>＋</span>';
 if(open)renderCalendar();
});
function updateGuests(){guestCount.textContent=String(guests);}
document.getElementById('guestMinus').addEventListener('click',()=>{guests=Math.max(1,guests-1);updateGuests();});
document.getElementById('guestPlus').addEventListener('click',()=>{guests=Math.min(8,guests+1);updateGuests();});
document.getElementById('continueBooking').addEventListener('click',()=>{
 const error=document.getElementById('step1Error');
 if(!selectedDate||selectedDate<todayISO){error.textContent='Please choose today or a future date.';return;}
 error.textContent='';
 const date=new Date(selectedDate+'T12:00:00');
 document.getElementById('visitSummary').textContent=date.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short',year:'numeric'})+' · '+guests+' guests';
 setStep(2);
});
document.querySelectorAll('.time-options button').forEach(button=>button.addEventListener('click',()=>{
 selectedTime=button.dataset.time;
 document.querySelectorAll('.time-options button').forEach(item=>{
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
const MAIL_ENDPOINT='PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE';
form.addEventListener('submit',async event=>{
 event.preventDefault();
 const name=form.elements.name.value.trim(),phone=form.elements.phone.value.trim(),email=form.elements.email.value.trim();
 const error=document.getElementById('step3Error');
 if(name.length<2){error.textContent='Please enter your name.';form.elements.name.focus();return;}
 if(!/^[+0-9()\\s-]{8,18}$/.test(phone)){error.textContent='Please enter a valid phone number.';form.elements.phone.focus();return;}
 if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)){error.textContent='Please enter a valid email address.';form.elements.email.focus();return;}
 if(MAIL_ENDPOINT.startsWith('PASTE_')){error.textContent='Email confirmations are not connected yet. The site owner needs to finish the mail setup.';return;}
 error.textContent='';
 const submit=form.querySelector('button[type="submit"]');
 submit.disabled=true;submit.textContent='SENDING REQUEST…';
 const code='NM-'+Math.random().toString(36).slice(2,8).toUpperCase();
 const booking={name,phone,email,date:dateInput.value,guests,time:selectedTime,area:selectedArea,code,website:form.elements.website.value,createdAt:new Date().toISOString()};
 try{
  await fetch(MAIL_ENDPOINT,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(booking)});
  let saved=[];try{saved=JSON.parse(localStorage.getItem('nmTableRequests')||'[]');if(!Array.isArray(saved))saved=[];}catch(e){}
  saved.push(booking);try{localStorage.setItem('nmTableRequests',JSON.stringify(saved));}catch(e){}
  document.getElementById('bookingCode').textContent=code;
  document.getElementById('bookingSummary').textContent=booking.date+' · '+booking.time+' · '+booking.guests+' guests · '+booking.area;
  document.querySelector('#confirmation > p').textContent='Your request has been submitted. A confirmation email should arrive shortly. Our team will follow up to confirm availability.';
  form.hidden=true;confirmation.hidden=false;
  progress.forEach((item,index)=>{item.classList.toggle('active',index===2);item.classList.toggle('complete',index<2);});
  confirmation.scrollIntoView({behavior:'smooth',block:'center'});
 }catch(err){
  error.textContent='We could not submit your request. Please try again.';
  submit.disabled=false;submit.innerHTML='REQUEST TABLE <span>↗</span>';
 }
});
document.getElementById('newBooking').addEventListener('click',()=>{
 form.reset();guests=2;selectedTime='';selectedArea='Indoor';updateGuests();
 selectedDate=todayISO;dateInput.value=todayISO;calendarMonth=new Date(today.getFullYear(),today.getMonth(),1);renderCalendar();
 document.querySelectorAll('.time-options button').forEach(button=>{button.classList.remove('selected');button.setAttribute('aria-pressed','false');});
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
