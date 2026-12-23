FUSERZ EVENTS – WEBSITE
=======================
A responsive, six-page static website. No dependencies, package manager or build step required.

OPEN LOCALLY
1. Extract the ZIP to a folder on your computer.
2. Open the Fuserz_Events folder.
3. Double-click index.html to open the homepage in your browser.

To preview using VS Code Live Server, open the Fuserz_Events folder in
VS Code, then right-click index.html and choose "Open with Live Server"
(if the Live Server extension is installed).

Alternatively, with Python installed, open a terminal inside the folder:
    python -m http.server 8000
and visit http://localhost:8000 in a browser.

EDITING
index.html          Home
about.html          About
services.html       Searchable service catalogue
corporate.html      Corporate & club events
gallery.html        Real event portfolio and brochures
contact.html        Contact and enquiry form
styles.css          Website styles and responsive layout
app.js              Navigation, catalogue, gallery, and enquiry behaviour
services-data.js    Service list
assets/             All website images
assets/events/      Nine real event photos (four have had the camera overlay removed)

HOSTING
Upload all files and folders (maintaining their relative paths) to the root
of any static web host. No server-side database is included. The enquiry
form opens the user's WhatsApp or email app; they review and send their
message there. Internet access is required for these contact actions.
