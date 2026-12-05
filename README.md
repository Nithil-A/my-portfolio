# Backend-Focused Full-Stack Developer Portfolio

A dynamic, animated, zero-dependency developer portfolio showcasing 4.3 years of backend & full-stack engineering experience, RESTful / GraphQL / tRPC APIs, and the 4-module Corporate Travel CRM microservice architecture.

## Structure
- `index.html` — Semantic page structure and sections
- `css/styles.css` — Multi-theme design system (`obsidian`, `midnight`, `light`), spotlight cards, scroll progress, and kinetic animations
- `js/data.js` — All resume content, Corporate Travel CRM modules/workflows/services/suppliers, skills, education, and personal contact details
- `js/main.js` — Node-graph canvas background, typewriter loop, interactive API playground, live CRM flow simulator, module explorer, and skill filters

## Customization
Update `personalInfo` in `js/data.js` (or update the page content directly in `index.html` / `js/data.js`) with your full name, location, email, GitHub, and LinkedIn links.

## Running Locally
Open `index.html` directly in your browser, or run a local server:
```bash
python -m http.server 8080
```
Then visit `http://localhost:8080`.
