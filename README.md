# Arun & Divya — Wedding Invitation Website

A responsive, single-page wedding invitation inspired by the reference screen recording.

## Preview locally
Open `index.html` in a browser.

## Personalise before publishing
1. Replace the three gallery placeholders with your couple photos. For each `.photo` block, replace the text with an `<img src="images/photo-1.jpg" alt="Arun and Divya">` element and add the images in an `images` folder. Set the image CSS to `width:100%;height:100%;object-fit:cover`.
2. In `index.html`, find `RSVP_WHATSAPP_NUMBER` and replace `91XXXXXXXXXX` with the WhatsApp number that should receive RSVPs (country code + number, digits only).
3. Confirm the spelling and exact map pin for “Vishnuin Auditorium”, and add the reception time if required.
4. If you want different family names, invitation wording, or event details, edit the text directly in `index.html`.

## Publish on Vercel
1. Create a free account at https://vercel.com/
2. Create a new project and import this folder from a GitHub repository, or use Vercel's CLI.
3. For a static site, use the project root as the root directory. No build command is needed; the output is the project root.
4. Deploy. Vercel will provide a public URL you can share.

You can also deploy this folder with Netlify Drop at https://app.netlify.com/drop.

## Notes
- The countdown uses India Standard Time and targets 15 January 2027 at 12:10 PM.
- Google Maps links currently use search queries for the named venues; confirm the exact auditorium pin before sharing.
- RSVP requires your WhatsApp number to be configured first.
