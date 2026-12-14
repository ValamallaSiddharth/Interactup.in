# InteractUp

A clean, interactive, dependency-free web application for the InteractUp global public speaking, debate, leadership, and live-projects ecosystem (6,000+ members across 45+ campuses).

## Features

- **Visual Theme & Dark Mode**: Warm off-white light theme (`#FAF9F6`) paired with an eye-comfort dark mode (`#0B0F19`), royal indigo (`#4F46E5`) actions, warm amber (`#F59E0B`) live highlights, and `Plus Jakarta Sans` + `Inter` typography.
- **Streamlined Navbar & Command Palette**: 4 grouped dropdowns (`Explore`, `Competitions & Projects`, `Community`, `Apply`), `Ctrl+K` / `⌘K` Quick Jump search across all competitions, projects, ecosystems, and forms, theme toggle, and Team Login portal.
- **Hero & Audience Switcher**: Interactive `For Students`, `For Colleges`, and `Live Projects` tabs with a live preview panel.
- **Interactive Speaker Booth Studio**: Built-in 60-second speaking simulator with `Impromptu Prompt`, `The Great Debate`, and `Startup Pitch` modes, randomized prompts, live countdown timer, self-checklist, and `localStorage` streak tracking.
- **Active Competitions & Live Projects**: 7 active competitions with rule/detail modals and a 6-track Pan-India Live Projects explorer (`45+` cities) with dynamic metrics.
- **13 Ecosystems & 2-Step Application Matcher**: Category-filtered ecosystem cards, a 2-step "Find Your Track" selector with a "View all 9 forms" toggle, and a Quick-Apply modal that generates an instant **InteractUp Member Pass**.
- **FAQ & Footer**: Accordion FAQ for public speaking & college partnerships and a minimal footer.

## Run locally

Open `index.html` directly in a browser or serve the folder with any static file server (no build step required):

```bash
python -m http.server 8080
```

## Before publishing live links

Replace the placeholder `#` destinations in `index.html` with your official WhatsApp invite and contact links, and connect your live form/SSO endpoints in `app.js` if needed.
