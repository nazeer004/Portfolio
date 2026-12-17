# NM — Kitchen & Table

A responsive restaurant website concept with an editorial visual direction, real food and dining photography, a sample menu, restaurant story, space gallery and a compact three-stage reservation experience.

## Live preview
https://nazeerux.site/projects/restaurant-reservations/

## Design direction
- NM monogram and restaurant identity
- Existing warm neutral / olive / terracotta palette retained
- Playfair Display and DM Sans typography retained
- Full-width photography and restrained editorial layouts
- Responsive navigation and subtle scroll reveals
- Menu, story, dining-space gallery, visit information and booking journey

## Reservation experience
1. **Your visit:** choose a date from a short date strip, party size, time and seating area.
2. **Your details:** enter only a name and phone number.
3. **Confirmation:** receive a demo reference and a clear booking summary.

The flow uses local browser storage so the interaction can be tested without a server. Time slots and seating options are illustrative demo data, not live inventory.

## Research references
- Bookanty booking widget: https://www.bookanty.com/booking-widget/ — short guest-facing booking steps and a working demo.
- CodeFronts restaurant reservation form: https://codefronts.com/components/css-forms/restaurant-table-reservation-form/ — date strip, guest stepper, time-slot selection and seating choices.
- OpenTable widget guidance: https://support.opentable.com/s/article/How-do-I-install-the-reservation-widget-to-take-reservations-on-my-website-and-Facebook?language=en_US — responsive embedded booking widget patterns.

## Important limitation
This GitHub Pages preview is a static front-end concept. It does **not** check real table availability, send email/SMS/WhatsApp notifications, or create a confirmed restaurant reservation. Menu items, prices, operating hours and the Ahmedabad location are illustrative portfolio content.

## Stack
HTML · CSS · JavaScript


## Email confirmation setup (required once)
The booking UI now includes the guest's email address. Email delivery uses the Google Apps Script backend in `mail-backend/Code.gs`.

To activate it:
1. Sign in to Google as **nmukhasam@gmail.com** and open https://script.google.com/home/projects/create.
2. Replace the starter code with the contents of `mail-backend/Code.gs` from this repository.
3. Save the Apps Script project.
4. Choose **Deploy → New deployment → Web app**.
5. Set **Execute as: Me** and access to **Anyone** so website visitors can submit requests. Review Google's public-web-app warning before deploying.
6. Authorize the requested mail-sending permission and deploy. Copy the Web app URL ending in `/exec`.
7. In `app.js`, replace `PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` in `MAIL_ENDPOINT` with that URL, then commit the change.

The backend sends (a) a request notification to the owner inbox and (b) an acknowledgement to the guest. The guest email explicitly says the request is not confirmed until availability is checked. Apps Script runs as the account that deploys it, so deploy while signed into the specified Gmail account. Google Apps Script web app deployment and mail permissions are documented here:
- https://developers.google.com/apps-script/guides/web
- https://developers.google.com/apps-script/reference/mail

**Until the deployment URL is configured in `app.js`, the website will not send email.** Do not publish the endpoint as a secret; add abuse controls and monitor quotas before using this for a real restaurant.
