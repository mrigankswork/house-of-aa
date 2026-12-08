HOUSE OF AA - WEBSITE
Web Development Final Project
Plain HTML, CSS and JavaScript (no Bootstrap, no libraries)


FOLDER STRUCTURE
----------------
websitedevfinalproject/
    index.html        Home page (must be called index.html)
    about.html        About page
    services.html     Services page (3 service cards + comparison table)
    projects.html     Projects gallery
    contact.html      Contact page (inquiry form + contact details)
    style.css         The one stylesheet for all pages
    script.js         Mobile menu toggle + contact form check
    README.txt        This file
    images/
        hero.webp         Home page main photo
        about.webp        About page photo
        project-1.webp    Project photos 1 to 9
        ...
        project-9.webp
    docs-for-pdf/     My notes and PDF draft (do NOT upload this folder to GitHub)


WHAT I STILL NEED TO REPLACE
----------------------------
Search every file for "[TO REPLACE" (Cmd+F / Ctrl+F) and swap in the real content:
    - Phone number (tel: links)          e.g. tel:+919876543210
    - WhatsApp link                       e.g. https://wa.me/919876543210
    - Email address (mailto: links)
    - Studio address, Google Maps link, working hours
    - About paragraph (about.html) and number of homes completed
    - Photo descriptions (alt text and captions)
    - Google Form id and entry numbers (contact.html, see below)

PHOTOS: the images folder has grey placeholder photos.
Replace each one with a real photo using the SAME file name.
Crop photos to 4:5 portrait (1080 x 1350 px, like an Instagram post)
and save them as .webp (free converter: squoosh.app).


SETTING UP THE CONTACT FORM (Google Forms, free)
------------------------------------------------
1. Go to forms.google.com and make a blank form called "House of AA Inquiry".
2. Add these questions in this order:
       Name            - Short answer
       Phone           - Short answer
       Email           - Short answer
       City            - Short answer
       Property type   - Multiple choice: Apartment, Villa, Office
       Rooms           - Checkboxes: Living room, Bedroom, Kitchen, Full home
       Message         - Short answer
   (Spell the options exactly like this, or the answers won't be saved.)
3. Settings > Responses: make sure "Restrict to users in ..." and
   "Limit to 1 response" are OFF, so anyone can send it.
4. Click the 3 dots (top right) > "Get pre-filled link".
   Type any test answer in every question, click "Get link", then "Copy link".
5. Paste the link somewhere. It looks like:
       https://docs.google.com/forms/d/e/FORM_ID/viewform?usp=pp_url&entry.111=...&entry.222=...
   - Copy FORM_ID into the form's action in contact.html and keep "/formResponse" at the end.
   - Each entry.NUMBER belongs to one question, in order. Put each one into
     the matching name="entry.NUMBER" in contact.html.
     (The 3 radio buttons share one entry number. The 4 checkboxes share one entry number.)
6. In Google Forms > Responses, click the Sheets icon to save answers in a Google Sheet,
   and click the 3 dots > "Get email notifications for new responses".
7. Test it: send the form on the live site and check the Responses tab.
   After sending, the visitor sees Google's "Your response has been recorded" page.

Backup if the Google Form does not work: change the form's action to
    mailto:[the business email]
This opens the visitor's email app with the answers instead.


HOW TO VIEW THE SITE ON MY COMPUTER
-----------------------------------
Double-click index.html to open it in a browser.

ADDING THE LOGO (when you have the file)
1. Save the logo as images/logo.png (square, about 200 x 200 px, transparent background).
2. In each of the 5 pages, find the comment "TO ADD THE LOGO" in the navbar and
   paste the img line shown there inside the <a class="nav-brand"> tag, before the first <span>.
3. The CSS class .brand-logo already sizes it to 44 x 44 px.
