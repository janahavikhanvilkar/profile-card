# Profile Card

An interactive, responsive profile card with a Light/Dark theme switch, built using HTML, CSS, and JavaScript.

🔗 **Live demo:** [janahavikhanvilkar.github.io/profile-card]( https://janahavikhanvilkar.github.io/profile-car/)

## Overview

This is a personal profile card for my frontend developer portfolio. It introduces who I am, shows my main skills, and gives visitors a quick way to reach me. The whole card changes look when you flip the theme, including the profile photo.

## Highlights

- 🌗 **Light / Dark toggle** at the top of the card
- 🖼️ **Theme-matched avatar**: a different profile photo for each mode
- 🟢 **"Available for projects" badge** with a live time display
- 🏷️ **Skill tags**: React, JavaScript, Node.js, MongoDB, UI Motion
- ✉️ **"Get in touch" button** that opens your email app
- 🔗 **Social icons** for TikTok, Instagram, Twitter, and my website
- 📱 **Responsive** layout that fits phones and desktops

## Tech stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Card structure and content |
| CSS3 | Styling, theme colours, responsive design |
| JavaScript | Theme toggle and live clock |

## Folder structure

```
profile-card/
├── index.html          # Card markup
├── style.css           # Styles and light/dark themes
├── script.js           # Theme toggle + clock logic
├── dark.jpg            # Avatar for dark mode
├── light.jpg           # Avatar for light mode
├── email.svg
├── instagram.svg
├── tiktok.svg
├── twitter.svg
└── website.svg
```

## Getting started

1. Clone the repository
   ```bash
   git clone https://github.com/janahavikhanvilkar/profile-card.git
   ```
2. Open the folder
   ```bash
   cd profile-card
   ```
3. Open `index.html` in your browser. No build step or dependencies needed.

## Customising

- Swap `dark.jpg` and `light.jpg` for your own photos
- Edit your name, title, bio, and skills in `index.html`
- Update the email and social links to your own profiles
- Tweak the colour values in `style.css` to change the theme
