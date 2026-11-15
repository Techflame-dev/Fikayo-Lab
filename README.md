# FIKAYO.LAB — Student Portfolio & Academic Planner

A responsive, multi-page personal portfolio and academic management website for **Fikayomi Shonuyi**, designed and hand-coded with **HTML, CSS and vanilla JavaScript**. No frameworks, no templates and no build step.

**CSC 106 · Introduction to Web Technologies · Practical Term Project**
**Fikayomi Shonuyi · BSc Software Engineering · Miva Open University**

🔗 **Live site:** https://fikayo-lab.vercel.app/
📁 **Repository:** https://github.com/Techflame-dev/Fikayo-Lab

---

## Pages

| Page | File | What it does |
| --- | --- | --- |
| Home | `index.html` | Name and photo in a poster-style hero, welcome message, brief biography with animated stats, links to every section |
| About Me | `about.html` | Education timeline, career aspirations, technical-skills table, hobbies and interests |
| Projects | `projects.html` | Four live client websites with screenshots, descriptions, tags and links, plus category filters and a case-study dialog with a screen gallery |
| Academic Planner | `planner.html` | Add tasks, mark them completed, delete them, filter them, track progress; includes a focus timer and soundtrack |
| Contact | `contact.html` | Name / email / phone / message form with live JavaScript validation |

## How each requirement is met

### Functional requirements
- **Homepage:** student name and photograph (`.hero`, `.portrait`), welcome message (`.hero-welcome`), navigation menu, brief biography (`#bio`) and a professional layout.
- **About Me:** educational background (`#education`), career aspirations (`#aspirations`), technical skills (`#skills`), hobbies and interests (`#hobbies`).
- **Projects:** four projects (Y.K.L.C. 2027, NatForge360°, Suulola Akinkunmi and O. Famawode), each with a description, screenshots and a live link.
- **Academic Planner:** add tasks, mark tasks as completed and delete tasks, all in JavaScript (`js/planner.js`).
- **Contact:** form with Name, Email Address, Phone Number and Message. JavaScript validation (`js/contact.js`) ensures:
  - no field is empty
  - the email format is valid (`/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`)
  - the phone number contains only digits (`/^\d+$/`)

### HTML
- **Semantic elements:** `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `figure`, `figcaption`, `address`, `time`, `dialog`, `details`/`summary`, `mark`, `cite`
- **Forms:** contact form and add-task form, using labels, `fieldset`/`legend` and radio, select, date and textarea inputs
- **Tables:** technical-skills table in `about.html` with `caption`, `thead`, `tbody`, `tfoot` and row/column `scope`
- **Images:** portrait photo and project screenshots, all with descriptive `alt` text
- **Hyperlinks:** site navigation, in-page jump links, `mailto:` / `tel:` links and external links
- **Lists:** unordered, ordered and description lists (`ul`, `ol`, `dl`)
- **Multimedia:** `<audio>` element on the planner page playing an original lo-fi loop (`assets/audio/focus-loop.wav`)

### CSS (`css/style.css`, a single external stylesheet)
- **Responsive design:** mobile-first layout with media queries at 640px, 760px, 900px and 1000px, plus fluid `clamp()` typography
- **Flexbox and CSS Grid:** used throughout, for example the header, project grid, planner layout and footer
- **Navigation styling:** pill navigation with an active-page state, and a full-screen animated menu on mobile
- **Animations and transitions:** split-letter headline reveal, scroll reveals, marquee tapes, page-transition curtain, hover effects and the task strike-through
- **Consistent colour scheme:** design tokens on `:root` (ink, paper, acid lime, flare orange), with a full **light/dark theme**
- **Mobile-friendly interface:** 44px+ touch targets, stacked table layout on small screens and no horizontal scrolling

### JavaScript
- **Event handling:** click, submit, input, blur, change, keydown, pointer and scroll events
- **DOM manipulation:** task items, dialog content, toasts, confetti and split-letter headlines are all created in JavaScript
- **Form validation:** inline, accessible error messages (`aria-invalid`, `role="alert"`) on the contact and planner forms
- **Dynamic content updates:** live progress ring, counters, clock, typewriter text and character counter
- **Arrays and functions:** tasks are stored as an array of objects and changed with `filter`, `find`, `sort`, `map`, `some` and `every`; project case studies (text and screen galleries) are stored in an array
- **Interactive task management:** add, complete, delete, filter and clear tasks, all saved in `localStorage`

## Extras
- Dark and light themes with a circular reveal transition (View Transitions API), remembered between visits
- Pomodoro focus timer with a Web Audio chime that can also start the soundtrack
- Keyboard shortcut: press <kbd>N</kbd> on the planner page to add a task
- Respects `prefers-reduced-motion`, includes a skip link and visible focus states, and uses ARIA where it helps
- Custom cursor on mouse and trackpad devices, a reading-progress bar, and confetti when every task is done

## Project structure

```
├── index.html
├── about.html
├── projects.html
├── planner.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   ├── main.js        # shared: theme, nav, scroll effects, transitions, toasts
│   ├── projects.js    # filters + case-study dialog
│   ├── planner.js     # task manager + focus timer + audio
│   └── contact.js     # form validation
└── assets/
    ├── favicon.svg
    ├── audio/focus-loop.wav
    └── images/        # portrait + projects/ (cover + extra screens per project)
```

## Running locally
Open `index.html` in any modern browser. To serve it locally instead:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Fonts
[Boldonse](https://fonts.google.com/specimen/Boldonse) for display type, [Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans) for body text and [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) for labels, all loaded from Google Fonts.
