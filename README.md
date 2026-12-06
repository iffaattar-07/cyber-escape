<<<<<<< HEAD
# Cyber Escape
Think Fast. Detect Threats. Stay Secure.

An interactive cybersecurity awareness browser game built with HTML5, CSS3, and Vanilla JavaScript. No backend or database required — all data persists in the browser's LocalStorage.

## What Is Cyber Escape?
Cyber Escape is a standalone cyberpunk-themed educational game where players become cybersecurity agents. The game teaches users to identify and avoid common digital threats through five interactive missions. Created for Hack Cats 2026 (Hack K-State), a 36-hour open-innovation hackathon organized by Kansas State University.

The game runs entirely on the client side. There is no server, no database, and no external assets needed beyond a web browser.

## The Five Missions

### 1. Phishing Trap
**Inbox forensics** — identify fake emails and phishing attempts.

- Scan email content for evidence: sender domain, greeting, urgency, link targets
- Decide: REPORT PHISH or MARK SAFE
- Every clue scanned earns a bonus. Beat the clock for speed points.
- 8 emails per sector, mixed legitimate and phishing messages

**Key learning points:**
- Check the sender domain — look-alike domains registered recently are red flags
- Hover links before clicking — the real destination may differ from the displayed text
- Treat urgency, secrecy, and unexpected attachments as red flags
- Real security notifications inform and point to the official app

### 2. Password Fortress
**Vault cracker** — solve password security challenges.

- Six rounds: pick the strongest password, spot the weak password, breach response, forge a password
- Use long, random passphrases. Length and randomness beat clever substitutions.
- Never reuse passwords. Store them in a password manager.
- Turn on passkeys or MFA on every important account.

**Key learning points:**
- Length and randomness win over complexity
- Password reuse turns a single breach into total compromise
- Security questions with findable answers are effectively another password
- Passkeys and hardware security keys are phishing-resistant

### 3. Link Detective
**URL autopsy** — identify malicious links.

- Dissect intercepted links. Read the domain right-to-left up to the first single slash
- Click the exact part of the URL that gives it away. If clean, press LINK IS SAFE.
- Accusing a safe link costs a core.

**Key learning points:**
- The real domain is the part just before the first single slash, read right-to-left
- Anything to the left of that domain is just a label the owner chose
- Distrust shortened links and look-alike spellings (e.g., streamb0x.com vs streamline.com)
- Type addresses or use bookmarks for sensitive sites instead of following links

### 4. Social Engineering
**Live conversations** — resist manipulation scenarios.

- Five scenarios unfold via phone call, in-person encounter, USB baiting, SMS, and direct message
- Each scenario has two beats. A bad choice ends it with a breach.
- Pressure is the weapon. The clock is the attacker.

**Key learning points:**
- Never share passwords or codes, even under pressure
- Verify requests through official channels you choose yourself
- Report attempts — reporting protects others too
- The defense is always: pause, verify through a channel you choose, report

### 5. Final Firewall
**Live packet stream** + boss round — combine all learned habits.

- Packets stream toward the core. The front packet is active.
- Press BLOCK (left arrow) or ALLOW (right arrow) before it reaches the core.
- Survive the stream, then beat the CORE OVERRIDE boss round.

**Key learning points:**
- Combine every habit: check the source, read the domain, resist pressure, protect accounts
- Phishing, passwords, links, and social engineering all arrive mixed together, faster and faster
- Trust your training: check the source, read the domain, resist pressure, protect accounts with unique passphrases and MFA

## Controls

| Key | Action |
|-----|--------|
| `Esc` | Pause / Resume |
| `1-4` / `A-D` | Select answer |
| `F` | Freeze time for 5 seconds (once per sector) |
| `Enter` / `Space` | Continue through screens |
| `←` / `→` | Block or allow (Mission 5) |

## Technology

- **HTML5** — Page structure
- **CSS3** — Cyberpunk terminal UI (Orbitron font, neon accents #00ff9c, #00e5ff, #2f6bff)
- **Vanilla JavaScript** — All logic, no frameworks, no dependencies
- **LocalStorage** — Game progress persistence
- **Web Audio API** — Synthesized sound effects (no external audio files)
- **Canvas** — Matrix rain background and particle effects

## Project Structure

```
cyber-escape/
├── index.html         # Game structure and UI containers
├── app.js            # Screen flow, mission control, report generation
├── data.js           # All mission content, emails, passwords, URLs, scenarios
├── engine.js         # Core systems: save/load, audio, timer, HUD, scoring
├── levels.js         # Five level controllers with unique mechanics
└── style.css         # Cyberpunk terminal UI styling
```

## Layout Improvements

Recent CSS fixes resolved several reported issues:

- **Email viewer sizing:** Added `min-width: 0` to panel elements, enabling the CSS Grid `1fr` column to distribute space properly. Without this, the email viewer collapsed into a narrow column.
- **Text wrapping:** Changed `white-space: nowrap` to `normal` on email sender and title elements, allowing natural text wrapping instead of forcing one word per line.
- **Mobile responsiveness:** Added `@media (max-width: 599px)` that stacks the three mission panels vertically on mobile devices (360/390/430px widths), each taking full width.
- **Text clipping prevention:** Removed `inset: 0` rules that were overriding the grid layout, causing panels to fill the entire parent container and overlap each other.
- **Email address wrapping:** Changed `word-break: break-all` to `overflow-wrap: break-word` on email addresses, allowing them to wrap at reasonable points (spaces, hyphens) instead of forced single-character breaks.

The game now renders correctly at:
- **Desktop:** 1366×768 and 1920×1080 — three-column layout with proper gaps between panels
- **Mobile:** 360×844, 390×844, 430×932 — single-column stacked layout, each panel full-width

## Development

Built with standard web technologies:
- No build steps, no bundlers, no npm install required
- All code is plain HTML, CSS, and JavaScript
- No external assets beyond web-safe fonts
- No backend or database — completely standalone

The game was originally created for Hack Cats 2026 at Kansas State University as a 36-hour open-innovation hackathon project.

## License

This project is available for educational purposes. Runs entirely in the browser — no installation required.
=======
# 🎮 CYBER ESCAPE
### Think Fast. Detect Threats. Stay Secure.

**Cyber Escape** is an interactive, cyberpunk-themed cybersecurity awareness game that transforms real-world digital security threats into engaging missions and challenges.

🌐 **Live Demo:** https://iffaattar-07.github.io/cyber-escape/

---

## 🚨 The Problem

Cybersecurity threats such as phishing emails, malicious URLs, weak passwords and social engineering attacks are increasingly common.

However, many people lack the practical knowledge to identify these threats and respond safely.

Traditional cybersecurity awareness methods often rely on passive learning through articles and presentations.

## 💡 Our Solution

Cyber Escape makes cybersecurity education interactive through a mission-based gaming experience.

Players become cybersecurity agents tasked with investigating threats, solving security challenges and protecting a compromised digital system.

Instead of simply learning cybersecurity concepts, players experience realistic scenarios and make decisions that test their awareness.

## 🎯 Game Missions

The game features five progressive missions:

| Mission | Name | Challenge |
|---|---|---|
| 01 | Phishing Trap | Investigate emails and identify phishing attempts. |
| 02 | Password Fortress | Solve password security challenges. |
| 03 | Link Detective | Investigate suspicious URLs and identify malicious links. |
| 04 | Social Engineering | Respond to manipulation and impersonation scenarios. |
| 05 | Final Firewall | Complete the ultimate cybersecurity challenge. |

Each mission introduces different gameplay mechanics and progressively challenges the player's cybersecurity knowledge.

## ✨ Key Features

- 🎮 Five interactive cybersecurity missions.
- 🏆 Score and XP progression system.
- ❤️ Lives and countdown timer.
- ⚡ Combo multipliers and rewards.
- 🔐 Realistic cybersecurity scenarios.
- 📊 Performance report and ranking system.
- 💾 LocalStorage-based progress saving.
- 🎨 Immersive cyberpunk gaming interface.
- 📱 Responsive interface for different screen sizes.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Game structure |
| CSS3 | Styling, animations and responsive layouts |
| JavaScript | Game engine and interactions |
| LocalStorage | Saving player progress |
| Canvas API | Background visual effects |
| Web Audio API | Game sound effects |

No backend or database is required.

## 🚀 Getting Started

### Run Locally

1. Clone the repository:

```bash
git clone https://github.com/iffaattar-07/cyber-escape.git
```

2. Navigate to the project directory:

```bash
cd cyber-escape
```

3. Open `index.html` in your browser.

Alternatively, use the VS Code Live Server extension.

### Play Online

Visit:

https://iffaattar-07.github.io/cyber-escape/

## 📁 Project Structure

```text
cyber-escape/
│
├── index.html
├── style.css
├── app.js
├── data.js
├── engine.js
└── levels.js
```

### File Overview

- `index.html` – Main application entry point.
- `style.css` – Game interface and visual styling.
- `app.js` – Application flow and UI interactions.
- `data.js` – Game data and configurations.
- `engine.js` – Core game mechanics and state management.
- `levels.js` – Mission implementations and gameplay logic.

## 🎮 Learning Outcomes

Through Cyber Escape, players can develop awareness of:

- Identifying phishing attempts.
- Understanding password security.
- Recognizing suspicious URLs.
- Detecting social engineering tactics.
- Making safer decisions online.

## 🌍 Impact

Our goal is to make cybersecurity awareness more accessible, engaging and practical.

By combining interactive gameplay with real-world digital security scenarios, Cyber Escape encourages players to develop safer online habits while enjoying a challenging gaming experience.

## 🏆 Built For

**Hack Cats 2026 – Hack K-State**

An open-innovation hackathon focused on building creative and impactful projects.

## 🤝 Contributing

Suggestions and improvements are welcome!

If you find an issue or have an idea to improve Cyber Escape, feel free to open an issue or submit a pull request.

## ⚠️ Disclaimer

Cyber Escape is an educational awareness game. Its scenarios are designed for learning purposes and should not be treated as a professional cybersecurity detection or protection tool.

---

**CYBER ESCAPE — Think Fast. Detect Threats. Stay Secure.** 🔐
>>>>>>> 60d10af0285d59966d53fdf4c75e22e1861edbc6
