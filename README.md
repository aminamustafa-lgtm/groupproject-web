[README.md](https://github.com/user-attachments/files/36152812/README.md)
# groupproject-web# CodeStart — Midterm 2

## Project
CodeStart is a beginner-friendly IT education website. It continues the same three-page website from Midterm 1:
- `index.html` — Home
- `courses.html` — Courses
- `about.html` — About us and contact form

## How to run
Open `index.html` in a browser. For the GitHub Pages version, upload the project folders and files to the same repository while preserving their structure or you can see the web project from browser https://groupproject-web.netlify.app/

## Midterm 2 features

| Feature | Description | Page |
|---|---|---|
| R1 — Burger menu | Opens/closes the mobile navigation and closes after a link is selected | All pages |
| R2 — Dark/light theme | Toggles the theme and remembers the choice with localStorage | All pages |
| R3 — Cards from data | Builds 8 course cards from the `courses` array in `js/data.js`; supports search and category filters, including a no-results message | Courses |
| R4 — Form validation | Prevents page reload, validates required fields, email format and course selection, displays field errors and success message, then clears the form | About us |
| Extra — FAQ accordion | Opens one answer at a time and closes the others | About us |
| Extra — Character counter | Displays the message character count and warns near the 300-character limit | About us |

## JavaScript files
- `js/common.js` — shared burger menu and theme features
- `js/data.js` — course data array
- `js/courses.js` — course card creation, search and category filtering
- `js/about.js` — form validation, FAQ accordion and character counter

All scripts are loaded from separate `.js` files with `defer`. No inline event handlers or JavaScript libraries are used.

## Team feature ownership
Fill in the real team members and assign exactly two features to each person before submission:

| Team member | Feature 1 | Feature 2 |
|---|---|---|
| Member 1 | R1 — Burger menu | Extra — FAQ accordion |
| Member 2 | R3 — Cards from data | Extra — Character counter |
| Member 3 | R2 — Theme | R4 — Form validation |

If the team has two or four members, update this table and the feature set to match the lecturer's team-size rule.

## Before submission
- Replace placeholder social links (`#`) with the real links.
- Confirm the contact details are correct.
- Fix any Midterm 1 feedback items not covered by this upgrade.
- Test all pages at 375px and 1280px.
- Open the browser Console and check every page for errors.
- Commit each member's own work. The lecturer requires at least 3 JavaScript-related commits per member.
- Push to the same GitHub repository and check the GitHub Pages link.
