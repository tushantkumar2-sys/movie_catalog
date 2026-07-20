# MovieCatalog

## Project Overview
MovieCatalog is a premium, Netflix-inspired (but original) dark-mode OTT movie catalog web application built with **React (JavaScript)** and **Vite**. It features a responsive navigation bar, hero section, and a glassmorphism movie grid with smooth animations.

## Features
- Premium OTT-style dark UI with gradient background
- Responsive layout (4 cards/row desktop, 2 tablet, 1 mobile)
- Search bar in the navbar (client-side filtering)
- Movie cards with:
  - Poster, name
  - IMDb rating ⭐
  - Release date, duration, genre, language
  - HD badge
  - Short description
  - Watch button
- Glassmorphism UI (rounded corners, shadows, hover glow)
- Smooth transitions + fade-in animations
- Footer with social links/icons

## Folder Structure
```text
MovieCatalog/
│
├── package.json
├── package-lock.json
├── vite.config.js
├── index.html
├── README.md
├── .gitignore
│
├── public/
│   ├── favicon.ico
│   ├── logo.png
│   └── hero-banner.jpg
│
└── src/
    ├── App.jsx
    ├── App.css
    ├── main.jsx
    │
    └── components/
        ├── Navbar.jsx
        ├── MovieCard.jsx
        └── Footer.jsx
```

## Technologies Used
- React (JavaScript)
- Vite
- HTML5
- CSS3

## Installation
```bash
cd "c:/Users/hp/Documents/movie catalog/MovieCatalog"
npm install
```

## Run
```bash
npm run dev
```

## Future Enhancements
- Persist search/filter preferences
- Add movie details modal / dedicated route pages
- Add categories/genres filtering chips
- Implement pagination and skeleton loading

