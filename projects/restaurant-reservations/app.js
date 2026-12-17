const form=document.getElementById('bookingForm');
const confirmation=document.getElementById('confirmation');
const dateInput=document.getElementById('date');
const today=new Date();today.setMinutes(today.getMinutes()-today.getTimezoneOffset());
dateInput.min=today.toISOString().slice(0,10);
form.addEventListener('submit',event=>{
 event.preventDefault();
 if(!form.reportValidity()) return;
 const data=Object.fromEntries(new FormData(form).entries());
 const code='OE-'+Math.random().toString(36).slice(2,8).toUpperCase();
 const booking={...data,code,createdAt:new Date().toISOString()};
 const saved=JSON.parse(localStorage.getItem('oliveEmberDemoBookings')||'[]');
 saved.push(booking);localStorage.setItem('oliveEmberDemoBookings',JSON.stringify(saved));
 document.getElementById('bookingCode').textContent=code;
 document.getElementById('bookingSummary').textContent=`${data.name} · ${data.date} · ${data.time} · ${data.guests} guest(s)`;
 form.hidden=true;confirmation.hidden=false;
 confirmation.scrollIntoView({behavior:'smooth',block:'center'});
});
document.getElementById('newBooking').addEventListener('click',()=>{
 form.reset();form.hidden=false;confirmation.hidden=true;document.getElementById('reserve').scrollIntoView({behavior:'smooth'});
});