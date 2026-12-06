# Cyber Escape

**Think Fast. Detect Threats. Stay Secure.**

---

## Project Overview

Cyber Escape is a standalone, browser-based cybersecurity awareness game. Players assume the role of a cybersecurity agent tasked with identifying and mitigating digital threats across five progressive missions. The game is designed to run entirely on the client side — no backend, no database, and no installation required.

The game was built for **Hack Cats 2026** (Hack K-State), a 36-hour open-innovation hackathon organized by Kansas State University. It serves as an interactive tool to help players recognize phishing emails, malicious URLs, weak passwords, and social engineering tactics through hands-on gameplay.

---

## Problem Statement

People frequently encounter phishing emails, malicious URLs, weak passwords, and social engineering attacks but often lack the knowledge to identify and avoid them. Traditional awareness methods rely on passive reading — this game replaces that interactivity with active decision-making in realistic cybersecurity scenarios.

**Core Threats Covered:**
- Phishing emails with look-alike domains and urgency tactics
- Weak or reused passwords vulnerable to cracking
- Malicious URLs and shortened links hiding true destinations
- Social engineering manipulation via phone, SMS, and direct message

---

## Key Features

- **Five unique missions**, each with distinct gameplay mechanics
- **Standalone application** — no backend or database required; all data persists in LocalStorage
- **Cyberpunk terminal UI** — Orbitron font, neon color scheme, canvas-based background effects
- **Responsive design** — works on desktop (1366×768, 1920×1080) and mobile (360×844, 390×844, 430×932)
- **Progressive difficulty** — missions increase in complexity and speed
- **Scoring and progression** — earn XP, climb ranks (RECRUIT → GHOST), track accuracy and streaks
- **Performance report** — generate a summary after completing all missions

---

## Five Missions

### 1. Phishing Trap — Inbox Forensics

- **Challenge:** Identify fake emails among mixed legitimate and phishing messages
- **Gameplay:** Scan email content for evidence (sender domain, greeting, urgency, link targets), then decide to REPORT PHISH or MARK SAFE
- **Key Learning:** Check sender domains, hover links before clicking, treat urgency/secrecy/unexpected attachments as red flags
- **Data:** 8 emails per sector, each with scan targets and explanations

### 2. Password Fortress — Vault Cracker

- **Challenge:** Solve password security across six locks
- **Gameplay:** Six rounds covering: pick the strongest password, spot the weak password, breach response (multiple-choice), and forge a password
- **Key Learning:** Use long random passphrases, never reuse passwords, store in a password manager, turn on passkeys or MFA
- **Key Data:** 6 locks · 4 mechanics (pick, spot, mc, forge) · password strength analyzer with bit counting

### 3. Link Detective — URL Autopsy

- **Challenge:** Identify malicious links by dissecting the URL
- **Gameplay:** A link appears in a browser bar. Dissect it. Click the part that gives it away. If the link is clean, mark it safe. Accusing a safe link costs a core.
- **Key Learning:** Read the real domain right-to-left up to the first single slash. The part just before the final .com/.net/.info is who really owns the page. Anything to the left is just a label.
- **Key Data:** 9 links with varying threat levels · domain analysis · shortened link detection

### 4. Social Engineering — Live Conversations

- **Challenge:** Respond safely to manipulation scenarios under pressure
- **Gameplay:** Live scenarios unfold in a chat or call. Pick your response. Each scenario has two beats. A bad choice ends it with a breach. Pressure is the weapon. The clock is the attacker.
- **Key Learning:** Never share passwords or codes, verify requests through official channels you choose, report attempts
- **Key Data:** 5 scenarios across 5 channels (phone call, in-person, baiting SMS, SMS + call, direct message) · each with multiple decision points

### 5. Final Firewall — Live Packet Stream + Boss Round

- **Challenge:** Survive a combined-threat packet stream, then complete a core override boss round
- **Gameplay:** Packets stream toward the core. The front packet is active. Press BLOCK (←) or ALLOW (→) before it reaches the core. Survive the stream, then complete the CORE OVERRIDE boss round (3 multiple-choice questions)
- **Key Learning:** Combine every habit: check the source, read the domain, resist pressure, protect accounts with unique passphrases and MFA
- **Key Data:** 8 packets (mixture of threats and clean) · boss round with 3 questions · coverage of all prior mission topics

---

## Technology Stack

| Technology | Purpose |
|---|---|
| **HTML5** | Page structure and semantics |
| **CSS3** | Cyberpunk terminal UI styling, animations, responsive layout, grid layout |
| **Vanilla JavaScript** | All game logic, UI flow, scoring, LocalStorage, Web Audio API — no frameworks, no dependencies |
| **LocalStorage** | Game progress persistence (no backend required) |
| **Canvas API** | Matrix rain background, particle effects on fx canvas |
| **Web Audio API** | Synthesized sound effects (click, type, scan, good, bad, win, lose, start, star) |

**No external asset downloads required.** All sounds are synthesized in real time. The only font is Orbitton, loaded from Google Fonts with a preconnect.

---

## Installation & Running

No installation required. The game is standalone.

1. **Open locally:** Double-click `index.html` or open it in any modern web browser (Chrome, Firefox, Safari, Edge)
2. **Or via local server:** `npx serve` or `python -m http.server` from the project directory (optional)
3. **Or play online:** https://iffaattar-07.github.io/cyber-escape/

**No npm install, no build steps, no dependencies.**

---

## Gameplay

### Controls

| Key | Action |
|---|---|
| `Esc` | Pause / Resume game |
| `1-4` or `A-D` | Select answer option |
| `F` | Freeze time for 5 seconds (once per sector) |
| `Enter` / `Space` | Continue through screens/menus |
| `←` / `→` | Block or allow (Mission 5 — Final Firewall) |

### Game Flow

1. **Boot sequence** — displays kernel linking and threat detection simulation
2. **Callsign entry** — enter your agent name (max 14 characters)
3. **Main menu** — Start Mission, Mission Select, Report, How to Play, Settings
4. **Briefing** — mission rules, intel, and objectives
5. **Gameplay** — mission-specific mechanics (see each mission above)
6. **Result screen** — score, accuracy, stars, XP gain, rank update
7. **Report** — view overall performance and skill matrix

---

## Project Folder Structure

```
cyber-escape/
├── index.html          # Page structure; HUD, canvas elements, modals, footer
├── app.js            # Screen flow, mission control, report generation, keyboard shortcuts, event handlers
├── data.js           # All mission content: emails, password challenges, link URLs, social engineering scenarios, packet stream, boss rounds, playbook
├── engine.js         # Core systems: LocalStorage save/load, audio (Web Audio API), timer, HUD updates, scoring, shared UI components
├── levels.js         # Five level controllers (L1–L5) each managing their own mechanic: phishing, passwords, links, social engineering, firewall+boss
└── style.css         # Cyberpunk terminal UI styling: variables, grid layouts per mission, animations, responsive breakpoints, component styles
└── styles/           # Directory containing style.css (cloned repo only)
```

---

## GitHub Pages Deployment

The game is published and playable at:

**https://iffaattar-07.github.io/cyber-escape/**

The deployment is static — just the HTML, CSS, and JS files. No build step, no server-side processing. The `gh-pages` branch is not required; the `main` branch's `index.html` is served directly from GitHub Pages settings.

---

## Hack Cats 2026 Information

- **Event:** Hack Cats 2026
- **Organizer:** Kansas State University
- **Format:** 36-hour open-innovation hackathon
- **Tagline:** Think Fast. Detect Threats. Stay Secure.
- **Project Type:** Interactive cybersecurity awareness browser game
- **Team:** Cyber Escape

The hackathon challenged participants to build solutions addressing real-world problems. Cyber Escape addresses the gap in cybersecurity awareness through interactive gameplay rather than passive reading.

---

## Current Status

- **All 5 missions** implemented and functional
- **Responsive layouts** verified at desktop (1366×768, 1920×1080) and mobile (360×844, 390×844, 430×932) viewports
- **No backend or database** — completely standalone, client-side only
- **Codebase:** 6 files (HTML, CSS, 3× JS) totaling ~111 KB
- **Last updated:** December 2026

### Roadmap (Future Improvements - Not Yet Implemented)

- Dark mode theme toggle
- Additional mission variants or expanded content per mission
- Localization / language support
- Enhanced analytics (per-mission breakdown stored in LocalStorage)
- Accessibility improvements (screen reader labels, focus management)
- Mobile touch event optimization

---

## Contributing

This project is read-only for the original hackathon submission. However, improvements are welcome:

- Fork the repository on GitHub
- Create a feature branch (`git checkout -b feature/foo`)
- Commit changes (`git commit -m 'fix: something'`)
- Push to the branch (`git push origin feature/foo`)
- Open a Pull Request against the `main` branch

**Note:** Changes to gameplay logic or mission mechanics should preserve the existing design language (colors, fonts, animations) and not introduce new dependencies.

---

## License

This project is available for educational purposes. Runs entirely in the browser — no installation required.

---

**CYBER ESCAPE** — Think Fast. Detect Threats. Stay Secure.

---
*Originally created for Hack Cats 2026 at Kansas State University. GitHub: https://github.com/iffaattar-07/cyber-escape • Live: https://iffaattar-07.github.io/cyber-escape/*