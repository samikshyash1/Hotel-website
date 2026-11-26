# Hotel Deepjyoti

A TypeScript website for Hotel Deepjyoti in Pokhara, Nepal. It includes a date and guest enquiry flow, click-to-call, directions, and a photo gallery with pointer-driven perspective effects.

## Local development

Use Node.js 24 and run `npm run dev`. Open the URL printed in the terminal. Run the command again after editing source files to rebuild.

## Deploy to Vercel

Import this repository into Vercel. Use the repository root and Node.js 24.x. The checked-in `vercel.json` runs `npm run build` and publishes `dist`. The build has no external package dependencies or environment variables.

The stay form prepares the details guests need for a phone enquiry. The hotel confirms availability, rates, and reservations by phone. Phone and address are based on the [Pokhara listing](https://restaurantguru.com/Hotel-DeepJyoti-Pokhara).

The page uses destination photography from Wikimedia Commons. Each image is credited in the gallery with its license and a link to the original. The photos show Pokhara destinations. The perspective and parallax effects run in the browser and respect reduced-motion settings.
