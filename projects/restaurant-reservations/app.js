const form=document.getElementById('bookingForm');
const confirmation=document.getElementById('confirmation');
const dateInput=document.getElementById('date');
const menuToggle=document.getElementById('menuToggle');
const mainNav=document.getElementById('mainNav');
const today=new Date();
today.setMinutes(today.getMinutes()-today.getTimezoneOffset());
dateInput.min=today.toISOString().slice(0,10);
document.getElementById('year').textContent=new Date().getFullYear();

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

form.addEventListener('submit',event=>{
 event.preventDefault();
 if(!form.reportValidity()) return;
 const data=Object.fromEntries(new FormData(form).entries());
 const code='NM-'+Math.random().toString(36).slice(2,8).toUpperCase();
 const booking={...data,code,createdAt:new Date().toISOString()};
 const saved=JSON.parse(localStorage.getItem('nmTableRequests')||'[]');
 saved.push(booking);
 localStorage.setItem('nmTableRequests',JSON.stringify(saved));
 document.getElementById('bookingCode').textContent=code;
 document.getElementById('bookingSummary').textContent=`${data.name} · ${data.date} · ${data.time} · ${data.guests} guest(s)`;
 form.hidden=true;
 confirmation.hidden=false;
 confirmation.scrollIntoView({behavior:'smooth',block:'center'});
});
document.getElementById('newBooking').addEventListener('click',()=>{
 form.reset();
 form.hidden=false;
 confirmation.hidden=true;
 document.getElementById('reserve').scrollIntoView({behavior:'smooth',block:'start'});
});

if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}
  });
 },{threshold:.12});
 document.querySelectorAll('.intro,.menu-section,.statement,.space-section,.quote-section,.reservation-section,.visit-section').forEach(el=>{el.classList.add('reveal');observer.observe(el);});
}else{
 document.querySelectorAll('.intro,.menu-section,.statement,.space-section,.quote-section,.reservation-section,.visit-section').forEach(el=>el.classList.add('is-visible'));
}
