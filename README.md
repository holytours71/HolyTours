# Holy Tours & Travels (React + Vite)

## Run it
Install Node.js (nodejs.org, version 18 or newer), then:

- Windows: double-click `start.bat`
- Mac/Linux: `./start.sh`
- Or manually: `npm install` then `npm run dev`

The site opens at http://localhost:5173

## Put it online
`dist/` already contains a ready-built copy. Drag the `dist` folder onto
https://app.netlify.com/drop to get a public link.
After editing, rebuild with `npm run build`.

## Project structure
    public/logo.png          Logo (replace to change)
    src/data/siteData.js     Vehicles, prices, destinations, services, FAQ, phone, email
    src/components/          One file per section (Hero, Fleet, Events, Faq, Footer ...)
    src/hooks/               useReveal (scroll animation), useToast (popup message)
    src/utils/helpers.js     money(), today(), go()
    src/styles.css           All styling and animations
    src/App.jsx              Page layout (assembles the components)

## Common edits
- Change phone, email or city: `CONTACT` in `src/data/siteData.js`
- Add a vehicle photo: put the image in `public/cars/` and add `img: "/cars/name.jpg"` to the vehicle
- Connect the enquiry form: see the TODO in `src/components/Enquiry.jsx`
- WhatsApp button link: `src/components/WhatsAppButton.jsx`

## Troubleshooting
- Error mentioning `tailwindcss` / `@tailwindcss/postcss`: a stray PostCSS or Tailwind
  config exists in a parent folder (for example `C:\Users\<name>\`). This project already
  blocks it with `postcss.config.cjs` and `vite.config.js`. If you still see it, make sure
  you are running `npm run dev` inside this project folder.
- `npm audit` warnings can be ignored for local development.
