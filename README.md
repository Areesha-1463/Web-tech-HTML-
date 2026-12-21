# Intl Virtual Academy website

This is the upgraded HTML/CSS/JavaScript website, based on the academy's original repository and assets. No installation or framework is required.

## Preview in VS Code
Open the folder, launch index.html with Live Server, or use `python -m http.server 8000` from the folder and open http://localhost:8000.

## Add or update courses
For a no-code draft editor, open **tools/course-editor.html** in your browser. Add, edit or remove courses, save them to the draft, then download the new catalog.js and replace the project file. The editor is local-only and never publishes changes itself. Alternatively, edit the `window.IVA_CATALOG` array in **catalog.js**. Each object has a unique id (letters/numbers/hyphens), title, subject, format, age (level description), ageMin, ageMax, icon, color, description, topics, status, and optional featured flag.

- New live course: use format "Live" and status "live".
- Workshop: use format "Workshop" and status "enquiry".
- Upcoming recorded course: use format "Recorded" and status "coming-soon".
- The catalogue, search results, detail page and booking form update automatically after the new file is deployed.
- Set featured:true to display a class in the homepage lists.
- Supported subject values: Academics, Technology, Languages, Islamic learning, Creative skills.
- Supported card colors: sky, rose, lavender, mint, gold, peach.

## Enquiries
The booking form prepares a message to the academy's confirmed WhatsApp or email. Parents still press Send in their app. No data is collected into a database, and the interface does not claim a booking has been confirmed.

## Recorded course launch
The current site has an interest-list workflow, not a paid course player. Do not place private video URLs, access tokens or payment secrets in the public catalogue.
When videos and the business's access/payment platform are ready, connect an authenticated learner portal in IVA_CONFIG.learnerPortal and change the corresponding course status only when genuinely available. Secure payment, access control, user accounts and private media belong in a hosted LMS or backend, not in client JavaScript.

## Hosting
The pages work on static hosting, including GitHub Pages, Vercel or Netlify. Configure the project's root as its publish directory. Preserve the relative asset paths so GitHub project subpaths work.

## Before marketing the site
Confirm actual class availability, fees, regulatory/business status, contact details and all curriculum descriptions. Review the privacy notice and add agreed enrolment/refund terms before taking payments. Only publish real testimonials and student images/videos with appropriate consent. Add official social profile links when supplied. Confirm domain ownership and connect a custom domain if desired.

## Parent age finder and learning-level check
- Every catalogue entry now includes integer ageMin/ageMax values from 4 through 18. These are suggested starting ages, not eligibility rules. Confirm course ranges with the academy before launch.
- Parents can enter an exact age on the homepage and see matching courses, filter the full catalogue by age, or select a learning-path age band.
- The free assessment asks nine original questions (three each in maths, English and reasoning). There are five age-banded question sets: 4–6, 7–9, 10–12, 13–15 and 16–18. Results are calculated locally; no personal information or answers are uploaded. This is an informal learning snapshot, not an accredited diagnostic or automatic school-grade placement. The academic team should review the question content and age suitability before launch.
- The local course editor supports minimum and maximum learner ages.
- Parent guide includes a practical printable preparation checklist.

No public hosting changes are made by editing this branch.
