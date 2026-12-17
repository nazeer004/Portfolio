# Restaurant Reservations — Website Demo

A responsive restaurant reservation website concept built with HTML, CSS and JavaScript.

## Live preview
https://nazeerux.site/projects/restaurant-reservations/

## Current demo behaviour
- Collects guest details, date, time, party size and special requests.
- Validates required fields and prevents past dates.
- Generates a booking reference after submission.
- Stores demo reservations in the visitor's browser using localStorage.
- Displays a confirmation state.

## Important limitation
This GitHub Pages preview is a static front-end demo. It does **not** send real emails, SMS or WhatsApp messages and it does not store reservations on a shared server. The Django + SQLite backend prototype with SMTP email notifications is a separate runnable project; configure its environment variables and deploy it to a Python-capable host before claiming live email delivery.

## Stack
HTML · CSS · JavaScript · Django backend prototype (separate package)
