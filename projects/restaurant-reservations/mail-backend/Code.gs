const OWNER_EMAIL = 'nmukhasam@gmail.com';

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (data.website) return json({ ok: true }); // honeypot
    const email = String(data.email || '').trim().toLowerCase();
    const name = String(data.name || '').trim().slice(0, 80);
    const phone = String(data.phone || '').trim().slice(0, 24);
    const date = String(data.date || '').trim();
    const time = String(data.time || '').trim();
    const guests = Math.max(1, Math.min(8, Number(data.guests) || 1));
    const area = String(data.area || 'Indoor').trim().slice(0, 20);
    const code = String(data.code || '').trim().slice(0, 20);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Enter a valid email address.');
    if (name.length < 2 || phone.length < 8 || !date || !time) throw new Error('Some booking details are missing.');

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const cache = CacheService.getScriptCache();
      const key = 'nm_booking_' + email;
      if (cache.get(key)) throw new Error('A request was already sent recently. Please wait before trying again.');
      cache.put(key, '1', 60);
    } finally {
      lock.releaseLock();
    }

    const dateLabel = date + ' · ' + time;
    const ownerSubject = 'New NM table request — ' + code;
    const ownerBody = [
      'A new table request was submitted on the NM website.',
      '',
      'Reference: ' + code,
      'Name: ' + name,
      'Email: ' + email,
      'Phone: ' + phone,
      'Date & time: ' + dateLabel,
      'Guests: ' + guests,
      'Seating: ' + area,
      '',
      'This is a booking request, not a verified live-availability reservation.'
    ].join('\n');
    MailApp.sendEmail({to: OWNER_EMAIL, subject: ownerSubject, body: ownerBody, replyTo: email, name: 'NM — Kitchen & Table'});

    const guestSubject = 'We received your table request · NM';
    const guestBody = [
      'Hi ' + name + ',',
      '',
      'Thanks for choosing NM. We’ve received your table request.',
      '',
      'Your request details:',
      'Reference: ' + code,
      'Date & time: ' + dateLabel,
      'Guests: ' + guests,
      'Seating: ' + area,
      '',
      'Our team will follow up to confirm availability. This email is a request acknowledgement, not a confirmed reservation.',
      '',
      'NM — Kitchen & Table'
    ].join('\n');
    MailApp.sendEmail({to: email, subject: guestSubject, body: guestBody, name: 'NM — Kitchen & Table'});
    return json({ ok: true, reference: code });
  } catch (err) {
    return json({ ok: false, error: String(err.message || 'Unable to send request.') });
  }
}

function doGet() {
  return json({ service: 'NM reservation mailer', ready: true });
}

function json(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}
