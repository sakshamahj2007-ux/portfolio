# saksham.ops — Personal Portfolio

> **Understanding the system first, then securing it.**  
> Personal developer & cyber security portfolio of **Saksham Jha**, B.Tech Computer Science & Engineering (Cyber Security) undergraduate at **K.R. Mangalam University**.

[![Live Portfolio](https://img.shields.io/badge/Live_Demo-Vercel-0b1020?style=for-the-badge&logo=vercel&logoColor=74e0c1)](https://portfolio-alpha-pearl-91.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-sakshamahj2007--ux-0b1020?style=for-the-badge&logo=github&logoColor=9d8cff)](https://github.com/sakshamahj2007-ux)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Saksham_Jha-0b1020?style=for-the-badge&logo=linkedin&logoColor=74e0c1)](https://www.linkedin.com/in/saksham-jha-b56880431/)

---

## Overview

**saksham.ops** is a responsive, zero-dependency personal portfolio built with vanilla **HTML5**, **CSS3**, and **JavaScript**. Designed around a dark cyber-security aesthetic (`#0b1020` canvas with mint `#74e0c1` and violet `#9d8cff` accents), the site highlights academic milestones, technical focus areas, and interactive project breakdowns without external frameworks or build tools.

---

## Key Features

* **Command-Palette Quick Jump (`Ctrl + K` / `Cmd + K`):** Keyboard-accessible command modal allowing visitors to filter and jump directly to sections, inspect project details, or copy contact info in one keystroke.
* **Interactive Project Inspection Modals:** Clicking any project card opens a dedicated modal displaying architectural highlights, tech stack tags, live deployment links, and GitHub source links.
* **Cursor-Tracking Spotlight Glow:** Subtle radial spotlight gradients (`--mx`, `--my`) across cards and buttons, paired with bounded parallax motion on hero floating pills.
* **Accessible & Motion-Aware:** Full keyboard navigation (`Enter`, `Space`, `Escape`), ARIA attributes, semantic landmarks, and automatic fallback for `prefers-reduced-motion`.
* **Responsive Zig-Zag Journey Timeline:** Custom SVG-connected milestone layout that adapts cleanly across desktop, tablet, and mobile viewports.

---

## Featured Projects

| Project | Category | Summary | Tech Stack |
| :--- | :--- | :--- | :--- |
| **[LevelPage (AccessAble AI)](https://build-just-push-arb.onrender.com/)** | Web & Apps | Multi-sensory web document reader adapting PDFs and scanned notes with English/Hindi OCR, OpenDyslexic fonts, Bionic Reading, and Web Speech TTS. | `Python` `Flask` `PyMuPDF` `Tesseract OCR` `JavaScript` |
| **[FASHIONISTA — Store UI](https://saksham-e-commerce.vercel.app)** | Web & Apps | Responsive fashion e-commerce storefront featuring structured product cards, category browsing, featured collections, and newsletter signup. | `HTML5` `CSS3` `Flexbox & Grid` `Responsive UI` |
| **VaniSetu — Live Translation Studio** | Web & Apps | Real-time speech, camera/image OCR, bidirectional live call translator (with draggable PiP), and 180° flippable face-to-face split-screen studio supporting 496 languages. | `HTML5` `Tailwind CSS` `JavaScript` `Tesseract.js` `Web Speech API` |

---

## Project Structure

```text
portfolio/
├── index.html      # Semantic sections, project cards, & accessible modal markup
├── style.css       # Custom theme variables, spotlight glow, zig-zag timeline, & responsive grid
├── script.js       # Ctrl+K command palette, project modal controller, & IntersectionObserver reveals
└── README.md       # Project documentation
```

---

## Local Development

No build steps or package installations are required:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/sakshamahj2007-ux/portfolio.git
   cd portfolio
   ```

2. **Open locally:**
   * Open `index.html` directly in your browser, **or**
   * Run a lightweight local server:
     ```bash
     npx serve .
     # or
     python -m http.server 8000
     ```

---

## Connect

* **Portfolio:** [portfolio-alpha-pearl-91.vercel.app](https://portfolio-alpha-pearl-91.vercel.app/)
* **GitHub:** [@sakshamahj2007-ux](https://github.com/sakshamahj2007-ux)
* **LinkedIn:** [Saksham Jha](https://www.linkedin.com/in/saksham-jha-b56880431/)
* **Email:** `saksham.ahj2007@gmail.com`

---

## License

This project is open-source and available under the [MIT License](LICENSE).
