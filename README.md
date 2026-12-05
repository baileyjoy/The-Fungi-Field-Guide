# Module7-Capstone-Documentation-Starter 2

# --- The Fungi Field Guide ---

GIT 337 - Final Capstone Project

# Project Description 
The Fungi Field Guide is a four page educational website for beginners interested in mushrooms, fungi, and forest ecology.

# Pages
- Home
- Species Library
- Forest Ecology
- Field Journal

# --- Progress Log --- 

- Created the project folder.
- Set up four HTML pages.
 - Created shared CSS and JavaScript files.
 - Created an images folder for website assets.

 - Created the homepage using semantic HTML.
 - Adapted the navigation structure from my Module 5 Birds of a Feather project.

 - Added a skip link and current-page indicator for accessibility.
 - Added introduction content and links to the three other web pages.
 - Connected the homepage to the shared CSS and JavaScript files.

 - Created a shared CSS design system with forest green, sage, parchment, and rust colors.
 - Added responsive typography, spacing, and reusable styles.
 - Styled the homepage her, navigation, action link, and exploration cards.
 - Adapted CSS layout techniques from Postmarked and interaction states from The Midnight Observatory. 
 - Added visible keyboard focus indicators and reduced-motion support.

 -Expanded the color palette with mushroom red, burgundy, and golden ochre.
 - Added accent colors to the homepage, action link, section heading, and cards.

-Adapted the JS navigation from my Module 5 Birds of a Feather project.
- Added menu open and close function.
- Added Escape key support and returned keyboard focus to the Menu button.
- Tested navigation at narrow and wide view ports.
- Confirmed navigation links remain visible without JS

- Crated the Species Library page using semantic HTML.
- Added three mushroom species with scientific names and habitat information.
- Reused the shared header, nav, skip link, and footer.
- Added a safety reminder about observing wild mushrooms.

- Created the Species Library page (species.html).
- Added the page heading "Meet the Mushrooms."
- Added six mushroom species:
  - Fly Agaric
  - Lion's Mane
  - Turkey Tail
  - Golden Chanterelle
  - Morel
  - Jack-o'-Lantern
- Included scientific names, appearances, habitats,
  toxicity information, and interesting facts.
- Added mushroom photographs to the images folder.
- Added descriptive alt text to the photographs.
- Added width, height, and lazy-loading attributes
  to the images.
- Included a mushroom safety reminder.
- Reused the site's navigation, skip link, and footer.

- Styled the 6 mushroom cards using the site's existing color palette.
- Used CSS Grid to organize the species cards.
- Limited the desktop layout to three columns.
- Added responsive breakpoints for tablet and mobile screens.
- Used object-fit: cover to keep the photos consistent.
- Check the layout by resizing the browser. 
- Confirmed the cards rearranged as the screen gets smaller.

- Added a Mycelium section to the Forest Ecology page.
- Used semantic HTML and aria-labelledby the connect the section to its heading.

- Added the Fungi and Trees section to the Forest Ecology page.
- Used semantic sections and matching aria-labelledby attributes.

- Added an accessible comparison table to the Forest Ecology page.
- Included a table caption, row and column headers.
- Added a wrapper to support responsive table styling.

- Created an original inline SVG illustration of tree roots and fungal mycelium.
- Added an accessible SVG title and description.
- Used a viewbox to support responsive scaling.

- Styled the Forest Ecology page using the shared design system.
- Added framed content sections, photo styling, and SVG presentation.
- Styled the accessible comparison table with clear headers and alternating rows.
- Reviewed the responsive layout and corrected the Species Library grid.

- Created the Field Journal observation form.
- Added labeled date, text, select, and textarea controls.
- Marked essential fields as required.
- Included a live status region for future form feedback.

- Styled the Field Journal using the shared woodland color palette.
- Added consistent spacing, borders, and typography to form controls.
- Added visible hover and keyboard focus styles.
- Checked the form layout at different browser widths.
 # --- Testing ---
Testing will be documented as the website is developed.

### Responsive Layout and Zoom Testing
**Browser: Google Chrome

# --- 320px Width Testing ---
- Tested all four pages at a 320px viewport width.
- Text remained readable.
- Images and page content fit within the viewport.
- No horizontal scrolling or layout problems were observed.
- Result: Pass.

# --- 200% Zoom Test ---
- Tested all four pages at 200% browser zoom.
- Text and page content remained readable.
- No layout problems were observed.
- Result: Passed. 

# --- Keyboard Accessibility Testing ---
- Tested keyboard navigation across all four pages.
- Confirmed the skip link can be accessed using Tab.
- Confirmed navigation links can be reached and activated.
- Verified that keyboard focus indicators are visible.
- Tested the responsive menu using the keyboard.
- Confirmed form fields can be accessed using Tab.
- Result: Passed. No keyboard navigation issues were observed.

# ---HTML and CSS Validation---
-Validated index.html, species.html, ecology.html, journal.html, in the W3C HTML validator.
- Corrected the SVG namespace in ecology.html from https to http.
- Final Result: All four pages passed with no HTML error

- Validated css/styles.css using the W3C CSS validation.
- Final result: passed with no CSS errors.

# --- Accessibility Testing - Skip Link
 - Issue found: the skip to main content link was visible when the page loaded.
 - Fix: Updated the CSS to visually hide the link until it receives keyboard focus.
 - Retest: Confirmed the link is hidden during normal browsing and appears when focused.
 Result: Pass

# --- AI Disclosure ---
