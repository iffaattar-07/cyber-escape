/* CYBER ESCAPE — game content & icons. Pure data, no logic. */
window.CE = window.CE || {};

/* ---------- Icons (inline SVG, stroke based) ---------- */
CE.ICON_PATHS = {
  mail: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 6l9 7 9-7"/>',
  key: '<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v4M15 12v3"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  mask: '<path d="M4 6c5-2 11-2 16 0v6c0 4-3.5 7-8 8-4.5-1-8-4-8-8z"/><circle cx="9" cy="11" r="1.5"/><circle cx="15" cy="11" r="1.5"/><path d="M9 16c2 1 4 1 6 0"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  hex: '<path d="M12 2l9 5v10l-9 5-9-5V7z"/>',
  freeze: '<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 2 3-2M9 20l3-2 3 2"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  sound: '<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
  mute: '<path d="M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  unlock: '<rect x="5" y="11" width="14" height="9" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/>',
  warn: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>',
  check: '<path d="M4 12l5 5L20 6"/>',
  cross: '<path d="M5 5l14 14M19 5L5 19"/>',
  skull: '<path d="M12 3a8 8 0 0 0-8 8c0 3 1.5 4.5 3 5.5V20h10v-3.5c1.5-1 3-2.5 3-5.5a8 8 0 0 0-8-8z"/><circle cx="9" cy="11" r="1.4"/><circle cx="15" cy="11" r="1.4"/><path d="M10 20v-2.5M14 20v-2.5"/>',
  play: '<path d="M7 4l13 8-13 8z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/>',
  chart: '<path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3"/>',
  phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  usb: '<path d="M12 3v14M12 3l-2 2.5M12 3l2 2.5M12 12l-4-2v-2M12 14l4-2v-2"/><circle cx="12" cy="19" r="2"/>',
  door: '<path d="M6 21V4h12v17M4 21h16"/><circle cx="14.5" cy="12.5" r=".8"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="1.5"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  print: '<path d="M7 9V3h10v6M7 17H4v-6h16v6h-3M7 14h10v7H7z"/>',
  home: '<path d="M3 11l9-8 9 8M5 10v10h14V10"/>',
  map: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>',
  retry: '<path d="M20 12a8 8 0 1 1-2.5-5.8M20 4v5h-5"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  block: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
  file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',
  qr: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h3v3M20 14v6h-3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/>'
};
CE.icon = function (n, c) {
  return '<svg class="ic ' + (c || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (CE.ICON_PATHS[n] || '') + '</svg>';
};

/* ---------- Mission metadata ---------- */
CE.LEVELS = [
  {
    id: 1, sector: 'SECTOR 01', name: 'PHISHING TRAP', icon: 'mail', mech: 'INBOX FORENSICS', targets: '8 EMAILS',
    skill: 'Spotting phishing emails',
    log: '> NEXUS-9 has flooded your inbox with decoys.\n> Real mail and fakes are mixed together.\n> Scan the evidence. Then make the call.',
    how: ['Click the glowing parts of an email to SCAN them for evidence.', 'Decide: REPORT PHISH or MARK SAFE.', 'Every clue you scan earns a bonus. Beat the clock for speed points.'],
    intel: 'You shop at <b>ByteMart</b>, bank with <b>NovaBank</b>, stream on <b>StreamBox</b> and share files in <b>OrbitDocs</b>. You have <b>no</b> SecurePay or CloudRiver account. You ordered a USB-C hub yesterday and signed in to NovaBank this morning. Your teammate Ravi said he would share the hackathon plan. The official hackathon site is <b>codecamp2026.org</b>.',
    focus: 'Check the sender domain, hover links before clicking, and treat urgency, secrecy and unexpected attachments as red flags.'
  },
  {
    id: 2, sector: 'SECTOR 02', name: 'PASSWORD FORTRESS', icon: 'key', mech: 'VAULT CRACKER', targets: '6 LOCKS',
    skill: 'Password & login security',
    log: '> The vault door is sealed with six locks.\n> NEXUS-9 is running a cracking rig at 10 billion guesses per second.\n> Out-think the machine.',
    how: ['Each lock is a different challenge: pick, spot, decide and forge.', 'Watch the crack-time meter. Longer and more random wins.', 'Forge a password that survives the attack. Personal info is a trap.'],
    intel: 'Attackers try leaked passwords, dictionary words, names, pets, dates and predictable tricks like <b>P@ssw0rd</b> first. <b>Length and randomness</b> beat clever substitutions.',
    focus: 'Use long, random passphrases, never reuse passwords, store them in a password manager and turn on passkeys or MFA.'
  },
  {
    id: 3, sector: 'SECTOR 03', name: 'LINK DETECTIVE', icon: 'link', mech: 'URL AUTOPSY', targets: '9 LINKS',
    skill: 'Identifying malicious links',
    log: '> Intercepted links are streaming through the grid.\n> Some are clean. Some are weapons.\n> Dissect the address. Find the giveaway.',
    how: ['A link appears in a browser bar. Dissect it.', 'Dangerous? CLICK the exact part of the URL that gives it away.', 'Clean? Press LINK IS SAFE. Accusing a safe link costs a core.'],
    intel: 'Read the <b>domain</b> right to left, up to the first single slash. The part just before the final <b>.com / .net / .info</b> is who really owns the page. Anything to the left is just a label the owner chose.',
    focus: 'Read the real domain, distrust shortened links and look-alike spellings, and type addresses or use bookmarks for sensitive sites.'
  },
  {
    id: 4, sector: 'SECTOR 04', name: 'SOCIAL ENGINEERING', icon: 'mask', mech: 'LIVE CONVERSATIONS', targets: '5 SCENARIOS',
    skill: 'Resisting social engineering',
    log: '> NEXUS-9 cannot break you with code. So it will try words.\n> Voices. Badges. Urgency. Charm.\n> Stay calm. Verify everything.',
    how: ['Live scenarios unfold in a chat or call. Pick your response.', 'Each scenario has two beats. A bad choice ends it with a breach.', 'Pressure is the weapon. The clock is the attacker.'],
    intel: 'Social engineers use <b>authority, urgency, fear, helpfulness and secrecy</b>. The defense is always the same: <b>pause, verify through a channel you choose, report</b>.',
    focus: 'Never share passwords or codes, verify requests through official channels you pick yourself, and report attempts.'
  },
  {
    id: 5, sector: 'SECTOR 05', name: 'FINAL FIREWALL', icon: 'shield', mech: 'LIVE PACKET STREAM', targets: '14 PACKETS + BOSS',
    skill: 'Combined threat response',
    log: '> This is it. The last firewall.\n> Everything you have learned arrives at once.\n> Block the threats. Allow the clean. Hold the core.',
    how: ['Packets stream toward the core. The front packet is active.', 'Press BLOCK (←) or ALLOW (→) before it reaches the core.', 'Survive the stream, then beat the CORE OVERRIDE boss round.'],
    intel: 'Phishing, passwords, links and social engineering all arrive mixed together, faster and faster. Trust your <b>training</b>: check the source, the domain, the pressure and the request.',
    focus: 'Combine every habit: check the source, read the domain, resist pressure and protect your accounts with unique passphrases and MFA.'
  }
];

CE.D = {};

/* ---------- LEVEL 1: emails ---------- */
CE.D.emails = [
  {
    name: 'SecurePay Support', addr: 'support@securepay-verify.co', subject: 'URGENT: Your account will be suspended in 24 hours', time: '03:12', phish: true,
    body: '<p><span class="hot" data-s="1">Dear Customer,</span></p><p>We detected unusual activity on your account. <span class="hot" data-s="2">Your account will be permanently suspended within 24 hours unless you verify your identity.</span></p><p><a class="lnk hot" data-s="3">Verify My Account Now</a></p><p>SecurePay Security Team</p>',
    scans: [
      { k: 'SENDER', r: 'securepay-verify.co is a look-alike domain registered 3 days ago. The real company is securepay.com, and you have no SecurePay account anyway.', flag: 1 },
      { k: 'GREETING', r: '"Dear Customer" is generic. Companies that hold your account address you by name.', flag: 1 },
      { k: 'URGENCY', r: 'A 24-hour suspension threat is a pressure tactic designed to make you act before you think.', flag: 1 },
      { k: 'LINK TARGET', r: 'Hover shows http://securepay-login.xyz/verify, an unrelated and unencrypted (HTTP) site built to steal logins.', flag: 1 }
    ],
    why: 'Textbook credential-harvesting phish: look-alike domain, generic greeting, urgency and a link to an unrelated site.',
    tip: 'Never use links in a scary email. Open the company app or type the address yourself.'
  },
  {
    name: 'ByteMart Orders', addr: 'orders@bytemart.com', subject: 'Your ByteMart order #48213 has shipped', time: '08:40', phish: false,
    body: '<p>Hi Alex,</p><p><span class="hot" data-s="1">Good news! Order #48213 (USB-C Hub, ordered 05 Dec) has shipped</span> and should arrive Tuesday.</p><p><a class="lnk hot" data-s="2">Track your package</a></p><p>Thanks for shopping with ByteMart.</p>',
    scans: [
      { k: 'SENDER', r: 'orders@bytemart.com matches the official domain. SPF and DKIM checks pass.', flag: 0 },
      { k: 'ORDER DETAILS', r: 'Order #48213 matches the USB-C hub you ordered yesterday. Expected, specific and calm.', flag: 0 },
      { k: 'LINK TARGET', r: 'Hover shows https://www.bytemart.com/orders/48213: official domain, HTTPS, matches the sender.', flag: 0 }
    ],
    why: 'Everything lines up: expected order, official domain, a link that matches the sender, and no pressure.',
    tip: 'Not every email is a trap. Verify the details you can, and do not become paranoid about everything.'
  },
  {
    name: 'Dr. Elena Ruiz (Dean)', addr: 'elena.ruiz.dean@gmail.com', subject: 'Quick favor. Are you at your desk?', time: '09:05', phish: true,
    body: '<p>Hi, I\'m in a meeting and can\'t talk right now. <span class="hot" data-s="1">I need you to buy 5 gift cards ($100 each) for a client. It\'s urgent, please keep this between us.</span></p><p>Send me the codes by reply. I\'ll reimburse you today.</p><p><span class="hot" data-s="2">Sent from my iPhone</span></p>',
    scans: [
      { k: 'SENDER', r: 'A dean writing from a free @gmail.com address. The display name is spoofed to look authoritative.', flag: 1 },
      { k: 'REQUEST', r: 'Gift-card codes + secrecy + urgency is the signature of business email compromise (BEC) fraud.', flag: 1 },
      { k: 'SIGNATURE', r: 'A generic mobile signature with no phone number or office details. Trivial to fake.', flag: 1 }
    ],
    why: 'Classic authority-impersonation scam. Gift cards are untraceable, so fraudsters love them.',
    tip: 'Any request for gift cards, wire transfers or secrecy should be verified by phone using a number you already know.'
  },
  {
    name: 'CloudRiver Billing', addr: 'accounts@cloudriver-billing.net', subject: 'Invoice #8841 overdue. See attached', time: '10:22', phish: true,
    attach: { name: 'Invoice_8841.pdf.exe', s: 1 },
    body: '<p>Hello,</p><p>Your payment is overdue. Open the attached invoice and <span class="hot" data-s="2">enable content/macros to view it</span>.</p><p>Regards,<br>Accounts Department</p>',
    scans: [
      { k: 'SENDER', r: 'cloudriver-billing.net is not the official cloudriver.com, and you have no CloudRiver invoice pending.', flag: 1 },
      { k: 'ATTACHMENT', r: '"Invoice_8841.pdf.exe": the real extension is .exe, an executable program. Double extensions hide malware.', flag: 1 },
      { k: 'INSTRUCTION', r: 'Legitimate invoices never ask you to enable macros or run anything to read them.', flag: 1 }
    ],
    why: 'A malware delivery attempt disguised as an invoice. The .exe is the giveaway.',
    tip: 'Check the full file extension. Never enable macros or run attachments from unexpected senders.'
  },
  {
    name: 'NovaBank Security', addr: 'alerts@novabank.com', subject: 'New sign-in to your account', time: '09:15', phish: false,
    body: '<p>Hi Alex,</p><p><span class="hot" data-s="1">We noticed a new sign-in from Chrome on Windows at 09:14 today.</span></p><p>If this was you, no action is needed. <span class="hot" data-s="2">If not, open the NovaBank app or call the number on the back of your card.</span> We will never ask for your password by email.</p>',
    scans: [
      { k: 'SENDER', r: 'alerts@novabank.com is the official domain. SPF and DKIM pass.', flag: 0 },
      { k: 'CONTENT', r: 'Matches the sign-in you made this morning. It is informational and asks for nothing.', flag: 0 },
      { k: 'ADVICE', r: 'It tells you to use the app or the number on your card, and offers no login link. That is how legitimate alerts behave.', flag: 0 }
    ],
    why: 'A real security notification: expected, calm, no link to click, and it directs you to official channels.',
    tip: 'Real alerts inform and point you to the official app. Phishing alerts push you to click.'
  },
  {
    name: 'OrbitDocs', addr: 'no-reply@orbitdocs.com', subject: 'Ravi shared "Hackathon-Plan" with you', time: '11:03', phish: false,
    body: '<p><span class="hot" data-s="2"><b>Ravi Patel</b> (your teammate) invited you to edit.</span></p><p><a class="lnk hot" data-s="1">Open in OrbitDocs</a></p><p class="dim">You received this because Ravi shared a file with you.</p>',
    scans: [
      { k: 'SENDER', r: 'no-reply@orbitdocs.com is the official domain. SPF and DKIM pass.', flag: 0 },
      { k: 'LINK TARGET', r: 'Hover shows https://orbitdocs.com/d/hackathon-plan, matching the sender domain.', flag: 0 },
      { k: 'CONTEXT', r: 'Ravi told you he would share this. Expected, no urgency and no threats.', flag: 0 }
    ],
    why: 'Expected share from a known teammate, official domain, matching link.',
    tip: 'When unsure even about a legit-looking share, open OrbitDocs directly and look for the file there.'
  },
  {
    name: 'StreamBox Billing', addr: 'billing@streambox.com', subject: 'Payment declined. Update your card to keep watching', time: '12:48', phish: true,
    body: '<p>Hi Alex,</p><p>Your last payment of $14.99 was declined. <span class="hot" data-s="1">Update your payment method within 48 hours to avoid interruption.</span></p><p><a class="lnk hot" data-s="2">www.streambox.com/billing</a></p><p>Thanks,<br>The StreamBox Team</p>',
    scans: [
      { k: 'SENDER HEADERS', r: 'The From address looks right, BUT the headers show SPF: FAIL, no DKIM signature, and a Reply-To of help@mailbox-9921.ru. The sender was spoofed.', flag: 1 },
      { k: 'DEADLINE', r: 'A 48-hour deadline is mild pressure, but pressure all the same.', flag: 1 },
      { k: 'LINK TARGET', r: 'The text says streambox.com but the real destination is streambox.com.account-update.help. The true domain is account-update.help.', flag: 1 }
    ],
    why: 'Hard mode. The visible sender and link text look perfect. Only the headers and the real link target expose it.',
    tip: 'Link text can say anything. Always check where it actually goes, or skip the link and open the app.'
  },
  {
    name: 'CodeCamp Organizers', addr: 'organizers@codecamp-2026.com', subject: 'Congratulations! Claim your prize', time: '13:30', phish: true,
    body: '<p>Hi Alex,</p><p>Congratulations, your team placed in the top 3! To release your prize we need your <span class="hot" data-s="1">full name, home address and Social Security Number</span> through our secure form within 24 hours.</p><p><a class="lnk hot" data-s="2">Submit prize details</a></p><p>The CodeCamp Team</p>',
    scans: [
      { k: 'SENDER', r: 'The official site is codecamp2026.org. codecamp-2026.com is a hyphenated .com registered yesterday.', flag: 1 },
      { k: 'REQUEST', r: 'Asking for your SSN through an email link is a huge red flag. Legit organizers announce winners publicly first and handle tax forms through a verified process.', flag: 1 },
      { k: 'LINK TARGET', r: 'Hover shows https://codecamp-prizes.work/form, an unrelated domain that is not the official site.', flag: 1 }
    ],
    why: 'Targeted spear-phishing built around something you really care about. It combines flattery, urgency and a request for your most sensitive data.',
    tip: 'Verify surprise prizes through the official website or an organizer you can reach in person. Never send an SSN by email or web form from a message.'
  }
];

/* ---------- LEVEL 2: passwords ---------- */
CE.D.pw = {
  pick1: {
    q: 'Which password would take an attacker the longest to crack?', sub: 'Offline attack at 10 billion guesses per second.',
    opts: [
      { t: 'Summer2024!', bits: 22, note: 'Season + year + symbol: the first pattern attackers try.' },
      { t: 'P@ssw0rd!', bits: 14, note: 'Leetspeak on a top-10 leaked password. Cracked instantly.' },
      { t: 'Fluffy#1', bits: 20, note: 'Pet name + tiny tweak. Short and guessable.' },
      { t: 'plum-orbit-tractor-velvet-anchor', bits: 64, note: 'Five random words: long, random and easy to remember.' }
    ],
    ans: 3,
    why: 'Length and randomness win. A passphrase of random words is far stronger than a short "complex" password.'
  },
  spot: {
    q: 'Select every WEAK password, then submit.', sub: 'Four of these eight are weak. Be careful: weak ones can look clever.',
    items: [
      { t: '123456', weak: 1, note: 'The most common password in every breach list.' },
      { t: 'k9#Lm2$vQx7!pZr', weak: 0, note: 'Long and random. Needs a password manager, but strong.' },
      { t: 'letmein2024', weak: 1, note: 'Common phrase + year. Cracked in seconds.' },
      { t: 'maple-giraffe-nickel-orbit-83', weak: 0, note: 'Random words + number. Strong and memorable.' },
      { t: 'Fluffy1990', weak: 1, note: 'Pet name + birth year, easy to guess from social media.' },
      { t: 'violet-canyon-engine-ripple', weak: 0, note: 'Four random words. Strong passphrase.' },
      { t: 'P@ssw0rd', weak: 1, note: 'Predictable substitutions fool nobody.' },
      { t: 'Zx4!rT8@wq1&Lo5m', weak: 0, note: 'Long, random and unique. Strong.' }
    ],
    why: 'Weak passwords follow human patterns: names, dates, keyboard walks and simple swaps. Strong ones are long and random.'
  },
  breach: {
    tag: 'BREACH ALERT', q: 'ALERT: "Streamly" was breached and your password leaked. You reuse that same password for your email and your bank. What is the best response?',
    opts: [
      { t: 'Change it on Streamly only', v: 'meh', fb: 'Streamly is fixed, but attackers will now try the same password on your email and bank. Credential stuffing is automatic.' },
      { t: 'Change it everywhere: a unique password per account (use a password manager) and turn on MFA', v: 'good', fb: 'Correct. Unique passwords stop one breach from unlocking everything, and MFA adds a second barrier.' },
      { t: 'Add a "1" to the end of the password everywhere', v: 'bad', fb: 'Attackers try these obvious variations automatically. It is still a reused, guessable password.' },
      { t: 'Do nothing. There is no sign of misuse yet', v: 'bad', fb: 'Stolen credentials are often used weeks later. Act as soon as you learn of a breach.' }
    ],
    why: 'After a breach, assume the password is public. Replace it everywhere you reused it.'
  },
  pick2: {
    q: 'Final pick: which is the STRONGEST?', sub: 'Offline attack at 10 billion guesses per second. Look past the symbols.',
    opts: [
      { t: 'My$ecureP@ssw0rd2026!', bits: 30, note: 'Long and "complex", but built on a dictionary phrase attackers expect.' },
      { t: 'T7#kP2$q', bits: 45, note: 'Truly random, but only 8 characters. Too short against modern hardware.' },
      { t: 'Br00klyn!Nets#99', bits: 33, note: 'Place + team + number with substitutions. Highly predictable.' },
      { t: 'orbit canyon plume ledger tractor', bits: 64, note: 'Five random words. Long and random beats short and complex.' }
    ],
    ans: 3,
    why: 'Complexity rules lie. Length plus true randomness is what resists cracking.'
  },
  mfa: {
    tag: 'LOGIN DEFENSE', q: 'Attackers have tricked you into typing your password into a fake site. Which protection STILL keeps them out?',
    opts: [
      { t: 'SMS text-message codes', v: 'meh', fb: 'Better than nothing, but SMS codes can be phished or stolen through SIM swapping.' },
      { t: 'Security questions (first pet, mother\'s maiden name)', v: 'bad', fb: 'Answers are often findable online and are effectively another password you cannot change.' },
      { t: 'An authenticator app code', v: 'meh', fb: 'Stronger than SMS, but a fake site can still relay the code in real time.' },
      { t: 'A passkey or hardware security key', v: 'good', fb: 'Correct. Passkeys and security keys are bound to the real site, so a look-alike page gets nothing usable.' }
    ],
    why: 'Phishing-resistant login (passkeys, security keys) is the strongest defense. Any MFA beats none.'
  },
  forge: {
    name: 'Maya Chen', facts: ['Dog: Biscuit', 'Born: 2003', 'Team: Lakers', 'City: Austin'],
    tokens: ['maya', 'chen', 'biscuit', '2003', 'lakers', 'austin']
  }
};

/* ---------- LEVEL 3: links ---------- */
/* segs: [text, isCulprit] */
CE.D.urls = [
  { ctx: 'Email from ByteMart about the order you placed yesterday.', safe: true, domain: 'bytemart.com',
    segs: [['https://', 0], ['www.bytemart.com', 0], ['/orders/track?id=48213', 0]],
    why: 'The real domain is bytemart.com, served over HTTPS, matching the sender and an order you made.' },
  { ctx: 'Email: "Your NovaBank account needs verification".', safe: false, domain: 'secure-verify.info',
    segs: [['http://', 0], ['novabank.com.', 0], ['secure-verify.info', 1], ['/login', 0]],
    why: 'Read right to left up to the first slash: the real domain is secure-verify.info. "novabank.com." is only a decoy subdomain. It also uses plain HTTP.' },
  { ctx: 'Pop-up ad: "You are today\'s lucky ByteMart winner!"', safe: false, domain: 'bytemart-rewards.top',
    segs: [['https://', 0], ['bytemart-rewards.top', 1], ['/claim', 0]],
    why: 'bytemart-rewards.top is not ByteMart. Brand name plus hyphen plus odd TLD (.top) is a classic scam pattern.' },
  { ctx: 'You clicked "Sign in" inside the OrbitDocs landing page.', safe: true, domain: 'orbitdocs.com',
    segs: [['https://', 0], ['accounts.', 0], ['orbitdocs.com', 0], ['/signin', 0]],
    why: 'accounts. is just a subdomain owned by orbitdocs.com. The real domain is exactly what you expect.' },
  { ctx: 'Text message: "StreamBox: confirm your account to avoid cancellation".', safe: false, domain: 'streamb0x.com',
    segs: [['https://', 0], ['streamb0x.com', 1], ['/account', 0]],
    why: 'Look closely: streamb0x has a zero instead of the letter o. Typosquatting relies on you not reading carefully.' },
  { ctx: 'SMS from an unknown number: "Parcel held. Pay $1.99 fee to release."', safe: false, domain: 'bit.ly (destination hidden)',
    segs: [['https://', 0], ['bit.ly/3xKf9Qa', 1]],
    why: 'Shortened links hide the destination, and an unexpected parcel fee is a classic smishing lure. Never tap them. Use the carrier app.' },
  { ctx: 'Email: "OrbitDocs: a file was shared with you".', safe: false, domain: '185.220.101.7',
    segs: [['https://', 0], ['orbitdocs.com@', 1], ['185.220.101.7', 1], ['/share', 0]],
    why: 'Everything before the @ is ignored as a login name. The real host is the raw IP address 185.220.101.7, a trick to fake a trusted name.' },
  { ctx: 'Link inside the official NovaBank app, "Help center".', safe: true, domain: 'novabank.com',
    segs: [['https://', 0], ['support.', 0], ['novabank.com', 0], ['/help/reset-password', 0]],
    why: 'support. is a subdomain of novabank.com, the real domain. Long paths and hyphens after the first slash are harmless.' },
  { ctx: 'Chat message from "a colleague": "Here is the salary doc you asked for".', safe: false, domain: 'file-share.work',
    segs: [['https://', 0], ['cloudriver.com.', 0], ['file-share.work', 1], ['/view?doc=salary', 0]],
    why: 'The real domain is file-share.work. cloudriver.com. in front is a decoy. A "colleague" sending a surprise link needs a call to confirm.' }
];

/* ---------- LEVEL 4: social engineering ---------- */
CE.D.scen = [
  {
    title: 'THE HELPFUL TECHNICIAN', chan: 'PHONE CALL', icon: 'phone', who: 'Unknown caller (ext. 5521)',
    take: 'Real IT staff never ask for your password. Verify requests by calling the helpdesk number you already know.',
    steps: [
      { say: '"Hi, this is Mike from IT Security. Our monitoring shows malware on your laptop. To remove it, I need your password right now."',
        opts: [
          { t: 'Give him the password so he can fix it', v: 'bad', fb: 'You handed over your credentials. Real IT never needs your password.' },
          { t: 'Ask for a ticket number, then hang up and call the official IT helpdesk yourself', v: 'good', fb: 'Perfect. You control the channel, so a real problem will be confirmed and a fake one will fall apart.' },
          { t: 'Give only your username so he can "look into it"', v: 'meh', fb: 'A username is not secret, but you stayed on the call on his terms and confirmed you are a live target.' },
          { t: 'Tell him to email you the request instead', v: 'meh', fb: 'Better than complying, but email can be spoofed. Contact IT through a channel you choose.' }
        ] },
      { say: '"The ticket system is down. If you do not act now your files will be encrypted in 10 minutes, and your manager will hear about this."',
        opts: [
          { t: 'Hang up, call the verified helpdesk number and report the attempt to security', v: 'good', fb: 'Textbook. Pause, verify, report. Reporting protects your colleagues too.' },
          { t: 'Panic and install the remote-access tool he suggests', v: 'bad', fb: 'Remote-access tools give attackers full control of your machine.' },
          { t: 'Read him just the first four characters "to prove it is you"', v: 'bad', fb: 'Partial passwords drastically cut guessing time. Never share any piece.' },
          { t: 'Ask him to confirm with your manager by email', v: 'meh', fb: 'Still on his terms. Call your manager directly with a number you already have.' }
        ] }
    ]
  },
  {
    title: 'THE TAILGATER', chan: 'IN PERSON', icon: 'door', who: 'Person in a delivery jacket',
    take: 'Physical security is cyber security. Politeness is not a security control. Let reception or security verify visitors.',
    steps: [
      { say: 'A person in a delivery jacket rushes up with both arms full: "Ugh, my badge is in my bag. Hold the door?" The server-floor door is closing.',
        opts: [
          { t: 'Hold the door. He has packages', v: 'bad', fb: 'Tailgating is one of the oldest intrusions. Anyone could wear a jacket.' },
          { t: 'Politely explain you cannot let anyone in without a badge and point him to reception', v: 'good', fb: 'Polite and firm. Reception can verify the delivery properly.' },
          { t: 'Let him in but ask his name', v: 'meh', fb: 'A name is easy to invent. You still let an unverified person into a secure area.' },
          { t: 'Badge him in "just this once"', v: 'bad', fb: 'You vouched for a stranger with your own identity. If anything goes wrong, it traces to you.' }
        ] },
      { say: '"Come on, I will get fired if I do not drop these in the server room! Two minutes, tops. Please!"',
        opts: [
          { t: 'Escort him to the reception or security desk so they can verify the delivery', v: 'good', fb: 'You stay helpful without bypassing the control.' },
          { t: 'Give in. He seems stressed', v: 'bad', fb: 'Emotional pressure is the attack. Empathy is fine, but verification is not optional.' },
          { t: 'Tell him to wait there while you ask a colleague what to do', v: 'meh', fb: 'Reasonable instinct, but do not leave him unattended in an access area. Involve security.' }
        ] }
    ]
  },
  {
    title: 'THE LOST USB', chan: 'BAITING', icon: 'usb', who: 'USB stick labeled "Salary_Review_2026"',
    take: 'Unknown USB devices can run attacks the moment they are plugged in. Hand them to security, unplugged.',
    steps: [
      { say: 'You find a USB stick in the parking lot. The label reads "Salary_Review_2026". Curiosity tugs at you.',
        opts: [
          { t: 'Plug it into your work laptop to find the owner', v: 'bad', fb: 'USB drives can auto-run malware or pose as keyboards. A tempting label is the bait.' },
          { t: 'Plug it into your personal computer at home instead', v: 'bad', fb: 'Same risk, and now your personal accounts and files are exposed.' },
          { t: 'Hand it to IT or security without plugging it in', v: 'good', fb: 'Exactly right. They have safe, isolated ways to examine it.' },
          { t: 'Throw it in the trash', v: 'meh', fb: 'Safe for you, but the finder who reports it helps security learn if the site is being targeted.' }
        ] },
      { say: 'A colleague peeks over: "Ha, that is probably Dave\'s. Just plug it into my laptop real quick. I will bring it to him."',
        opts: [
          { t: 'Decline. Security will handle it and return it if it is legit', v: 'good', fb: 'You held the line even under friendly peer pressure.' },
          { t: 'Agree, but only on an old isolated PC', v: 'meh', fb: 'Better thinking, but leave this to professionals with proper sandboxes.' },
          { t: 'Plug it in. What is the worst that could happen?', v: 'bad', fb: 'The worst: ransomware across the network. Curiosity is a vulnerability.' }
        ] }
    ]
  },
  {
    title: 'THE FRAUD DEPARTMENT', chan: 'SMS + CALL', icon: 'chat', who: '"NovaBank Fraud Team"',
    take: 'Never read out one-time codes. Hang up and call the number on your card. Banks never ask for codes.',
    steps: [
      { say: 'SMS: "NovaBank Fraud: suspicious $842 charge. Reply YES if this was you." Seconds later your phone rings: "We just texted you a 6-digit code. Please read it to me so I can cancel the charge."',
        opts: [
          { t: 'Read the code to him. He is cancelling the charge', v: 'bad', fb: 'That code was a real login or reset code. You just handed over your account.' },
          { t: 'Hang up and call the number on the back of your card', v: 'good', fb: 'Perfect. You choose the channel, and the bank will tell you the truth.' },
          { t: 'Ask him to read your full card number to prove he is real', v: 'meh', fb: 'Scammers often already have your data. Proof by information does not work. Call the bank yourself.' },
          { t: 'Reply YES to the SMS first', v: 'bad', fb: 'Replying confirms your number is active and gives the scammer a thread to keep pulling.' }
        ] },
      { say: 'You check the app: no charge. The scammer calls back, angry: "You are making a mistake! Give us the code or your account will be frozen!"',
        opts: [
          { t: 'Block the number and report the scam to your bank', v: 'good', fb: 'Clean finish. Reporting helps banks protect everyone.' },
          { t: 'Stay on the line and argue with him', v: 'meh', fb: 'You said no, but engaging gives scammers openings. End the call.' },
          { t: 'Give the code to make him stop', v: 'bad', fb: 'Pressure worked. Anger is a tool, and hanging up is your answer.' }
        ] }
    ]
  },
  {
    title: 'THE DREAM JOB', chan: 'DIRECT MESSAGE', icon: 'user', who: '"Sarah, Recruiter at TechNova"',
    take: 'Employers do not need your ID or SSN before an offer, and they do not rush you. Verify the company independently.',
    steps: [
      { say: '"We loved your profile! Before the interview, please send a photo of your ID and SSN for a quick background check, and run this skills test: Test_Setup.zip."',
        opts: [
          { t: 'Send the ID photo and SSN. This is a great opportunity', v: 'bad', fb: 'Identity theft in progress. Legitimate employers collect this only after an offer, through secure HR systems.' },
          { t: 'Verify the recruiter and company on the official careers site. Never send sensitive data before an offer', v: 'good', fb: 'Smart. Real roles are listed on the company site, and sensitive data is never needed this early.' },
          { t: 'Ask her to share the test through an official portal link', v: 'meh', fb: 'Good instinct, but you should also verify the recruiter exists before engaging further.' },
          { t: 'Download and run Test_Setup.zip right away', v: 'bad', fb: 'Unknown archives and executables are a common malware vector, especially in fake "skills tests".' }
        ] },
      { say: '"We are almost out of slots. Answer in the next 10 minutes or the offer goes to someone else!"',
        opts: [
          { t: 'Decline, report the profile and keep applying through official channels', v: 'good', fb: 'Real employers do not run 10-minute countdowns. Reporting the fake profile protects others.' },
          { t: 'Send everything quickly so you do not lose the job', v: 'bad', fb: 'Artificial scarcity is the trap. Urgency is the tell.' },
          { t: 'Send just the ID photo, not the SSN', v: 'meh', fb: 'Less harmful, but an ID photo alone enables identity fraud.' }
        ] }
    ]
  }
];

/* ---------- LEVEL 5: packets & boss ---------- */
CE.D.packets = [
  { k: 'EMAIL', t: 'Your mailbox is 98% full. Expand storage now', s: 'from it-helpdesk@c0rp-support.com', threat: 1, why: 'A zero in the domain, generic urgency and a "storage" lure.' },
  { k: 'URL', t: 'http://novabank.com.login-check.info/signin', s: 'sent in a text message', threat: 1, why: 'The real domain is login-check.info. "novabank.com." is a decoy.' },
  { k: 'PASS', t: 'Set the admin password to: Welcome123', s: 'proposed by a new teammate', threat: 1, why: 'A default-style, common pattern: guessable in seconds.' },
  { k: 'MSG', t: 'It\'s the CEO. Buy 5 gift cards and send me the codes. Tell nobody.', s: 'chat from an unknown number', threat: 1, why: 'Authority + urgency + secrecy + gift cards = business email compromise.' },
  { k: 'FILE', t: 'Salary_Q4.xlsm. Enable macros to view', s: 'attachment from an unknown sender', threat: 1, why: 'Macro-enabled files from strangers are a malware classic.' },
  { k: 'URL', t: 'https://bit.ly/3zQprz', s: 'SMS: "You won a prize! Claim now"', threat: 1, why: 'Shortened link hiding the destination, plus an unexpected prize.' },
  { k: 'CALL', t: '"Tech Support" asks to remote into your PC to fix a virus', s: 'unsolicited phone call', threat: 1, why: 'Unsolicited support calls are scams. Never grant remote access.' },
  { k: 'EMAIL', t: 'OrbitDocs storage expires today. Renew at orbitdocs-renew.top', s: 'from billing@orbitdocs-mail.top', threat: 1, why: 'Wrong domain and TLD, urgency and a payment push.' },
  { k: 'PASS', t: 'Use one password for email, bank and shop: Tiger2024!', s: 'advice note from a colleague', threat: 1, why: 'Password reuse means one breach unlocks everything. Plus it is weak.' },
  { k: 'QR', t: 'QR sticker on the parking meter: pay-park-fast.xyz', s: 'physical sticker', threat: 1, why: 'Fake QR stickers ("quishing") lead to payment-stealing sites. Use the official app.' },
  { k: 'MFA', t: '6th sign-in approval request at 3:02 AM. You did not try to log in.', s: 'authenticator push', threat: 1, why: 'MFA fatigue attack. Deny, change your password and report it.' },
  { k: 'EMAIL', t: 'Ravi shared "Hackathon-Plan" with you', s: 'no-reply@orbitdocs.com · SPF pass', threat: 0, why: 'Expected share from your teammate on the official domain.' },
  { k: 'URL', t: 'https://support.novabank.com/help', s: 'opened from the official NovaBank app', threat: 0, why: 'Real domain novabank.com, trusted subdomain, HTTPS.' },
  { k: 'PASS', t: 'Passphrase "tiger-lamp-cloud-seven-42" saved in your password manager', s: 'new account setup', threat: 0, why: 'Long, random and stored in a manager: good hygiene.' },
  { k: 'MSG', t: 'Standup moved to 10:30. Updated calendar invite sent.', s: 'teammate in the team chat', threat: 0, why: 'A known sender with a normal, low-risk request.' },
  { k: 'FILE', t: 'Lecture_Notes_Week9.pdf', s: 'downloaded from the university portal you opened yourself', threat: 0, why: 'Trusted source that you navigated to yourself.' },
  { k: 'EMAIL', t: 'Your ByteMart order #48213 has shipped', s: 'orders@bytemart.com · order you placed', threat: 0, why: 'Expected order, official domain.' },
  { k: 'URL', t: 'https://en.wikipedia.org/wiki/Phishing', s: 'shared in class chat', threat: 0, why: 'Clean domain, HTTPS, and you expected a reference link.' },
  { k: 'MFA', t: 'Approve sign-in to NovaBank? You just tapped "Log in".', s: 'authenticator push', threat: 0, why: 'A prompt you triggered yourself.' },
  { k: 'URL', t: 'https://accounts.orbitdocs.com/signin', s: 'from your saved bookmarks', threat: 0, why: 'Real domain orbitdocs.com reached from a bookmark.' }
];

CE.D.boss = [
  { tag: 'CORE OVERRIDE 1/3', q: 'A message claims to be your bank. It says your card is locked and gives a link. What is your FIRST move?',
    opts: [
      { t: 'Click the link and log in fast before the card is blocked', v: 'bad', fb: 'Rushing is exactly what the attacker wants. The link probably leads to a fake login.' },
      { t: 'Ignore the link. Open your bank\'s official app or call the number on your card', v: 'good', fb: 'Correct. You pick the channel and verify independently.' },
      { t: 'Reply to the message asking if it is real', v: 'bad', fb: 'Replying confirms your number is active and talks to the attacker.' },
      { t: 'Forward it to friends as a warning', v: 'meh', fb: 'Well-meaning, but it spreads a live link. Report it to the bank instead.' }
    ] },
  { tag: 'CORE OVERRIDE 2/3', q: 'On chat, a stranger claiming to be "IT" asks for your VPN password because he is locked out. You...',
    opts: [
      { t: 'Refuse and point him to the official IT ticket system, then report the request', v: 'good', fb: 'Correct. Never share credentials, and reporting protects others.' },
      { t: 'Share it. Locked-out people are stressed and he sounds legit', v: 'bad', fb: 'Helpfulness is a social-engineering lever. IT never needs your password.' },
      { t: 'Send half of the password for now', v: 'bad', fb: 'Partial secrets still help attackers a lot.' },
      { t: 'Ask him for his employee ID first', v: 'meh', fb: 'IDs are easy to invent. Verify through official channels.' }
    ] },
  { tag: 'CORE OVERRIDE 3/3', q: 'Which setup gives your accounts the strongest protection?',
    opts: [
      { t: 'One very complex password reused everywhere', v: 'bad', fb: 'Reuse turns a single breach into a total compromise.' },
      { t: 'Unique long passphrases in a password manager, plus passkeys or an authenticator app', v: 'good', fb: 'Correct. Unique credentials plus a strong second factor is the gold standard.' },
      { t: 'Short passwords changed every week', v: 'bad', fb: 'Frequent forced changes produce predictable patterns. Length and uniqueness matter more.' },
      { t: 'Security questions with creative false answers', v: 'meh', fb: 'Better than true answers, but still weaker than MFA or passkeys.' }
    ] }
];

CE.D.playbook = [
  ['PAUSE', 'Urgency, fear and secrecy are the attacker\'s favorite weapons. Slow down.'],
  ['VERIFY', 'Use a bookmark, the official app or a phone number you already know, never the one in the message.'],
  ['INSPECT', 'Read the real domain: right to left, up to the first single slash. Check the sender, attachments and link target.'],
  ['PROTECT', 'Long unique passphrases, a password manager and passkeys or MFA on every important account.'],
  ['REPORT', 'Report phishing and scams to your IT team or provider. Do not just delete them. It protects others.']
];
