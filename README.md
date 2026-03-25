# Gloss & Co Salon Experience

A front-end React project for a fictional salon brand, built to showcase three styling approaches in one app:

- Traditional CSS
- CSS Modules
- Material UI

The app includes:

- A services and pricing page
- A team page with stylist profiles
- A multi-step booking flow with interactive Material UI components

## Suggested Repository Name

`gloss-and-co-salon-experience`

Other solid options:

- `gloss-and-co-booking-ui`
- `react-salon-ui-showcase`
- `gloss-and-co-react-app`

## Tech Stack

- React
- Vite
- Material UI
- CSS Modules
- Traditional CSS

## Features

- Responsive salon landing experience across multiple pages
- Styled service cards and pricing layout
- Team showcase with modular component styling
- Appointment booking flow with:
  - Stepper navigation
  - Accordions
  - Stylist selection
  - Budget slider
  - Loading state
  - Snackbar confirmation
  - Post-submit rating interaction

## Run Locally

```bash
npm install
npm run dev
```

## Project Structure

```text
src/
  pages/
    ServicesPage.jsx
    TeamPage.jsx
    BookingPage.jsx
  styles/
    services.css
    team.module.css
    stylist.module.css
```

## Notes

This project is positioned as a UI-focused front-end build. The booking flow is currently client-side only and does not persist submissions to a backend.
