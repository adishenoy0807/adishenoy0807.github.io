/* Stations: every stop on the map, in passport order. The key before the colon (central, vibe, …) is the station id.
   Fields are explained in CONTENT-GUIDE.md, section 3. Keep the ids central, contact and c12. */
export default {
  central: {
    name: 'Zych central', x: 600, y: 380, line: 'p', kind: 'hub', lx: 572, ly: 460, la: 'end',
    title: 'Welcome aboard',
    text: 'Hi, I\'m Adi, a Computer Science and Engineering student specialising in AI and ML. I like building things, understanding how they work and making them better. Ride the Projects line for what I\'ve built, Journey for college and what\'s next, and Skills for what I work with. In a hurry? The Express button gives you the one-page version.'
  },

  /* ---- Projects line: featured builds ---- */
  vibe: {
    name: 'VibeCheck', x: 735, y: 380, line: 'p', icon: 'window', ix: 735, iy: 442, lx: 735, ly: 350,
    title: 'VibeCheck: website quality review',
    text: 'A platform that reviews websites, especially ones built through vibe coding, and suggests how to make them better. It points out likely bugs and accessibility issues so developers can catch weak spots before they deploy.',
    tl: 'Focus', tags: ['Bug spotting', 'Accessibility', 'Fix suggestions']
  },
  nifty: {
    name: 'NiftyBot', x: 860, y: 380, line: 'p', icon: 'laptop', ix: 860, iy: 318, lx: 860, ly: 424,
    title: 'NiftyBot: automated trading system', date: 'In development · paper trading',
    text: 'A modular Python trading system for Indian markets and options workflows. It reads 15-minute candles through Zerodha KiteConnect, generates EMA 20/50 crossover signals, plans each trade with a stop-loss and target, and reports through a Telegram bot. Separate modules handle market data, signals, orders, risk and logging, and it runs in paper-trading mode while in development.',
    tags: ['Python', 'Zerodha KiteConnect', 'Telegram Bot API']
  },
  krishi: {
    name: 'KrishiSetu', x: 465, y: 380, line: 'p', icon: 'trophy', ix: 465, iy: 318, lx: 465, ly: 424,
    title: 'KrishiSetu: market intelligence for farmers', date: 'Smart India Hackathon problem',
    text: 'A farmer-focused platform for deciding where to sell. It is designed to compare selling opportunities using market prices and demand, factor in transport and logistics so the comparison is about profit rather than the quoted price, match farmers with suitable buyers, and back it all with AI-driven recommendations.',
    tl: 'Focus', tags: ['Price & demand', 'Buyer matching', 'Logistics-aware profit']
  },
  campus: {
    name: 'Campus Connect', x: 340, y: 380, line: 'p', icon: 'palette', ix: 340, iy: 442, lx: 340, ly: 350,
    title: 'Campus Connect: college event discovery',
    text: 'A college-focused platform that brings campus events into one place, so students can discover what\'s on and reach registration information without hunting through group chats.',
    tl: 'Focus', tags: ['Event discovery', 'Campus life']
  },
  soon: {
    name: 'Opening 2027', x: 1110, y: 380, line: 'u', kind: 'soon', icon: 'cone', ix: 1110, iy: 322, lx: 1110, ly: 424,
    title: 'Track under construction', date: 'Coming soon',
    text: 'New projects are being built on this stretch of line. Check back soon: this map grows with every build.'
  },

  /* Smaller builds and experiments (same Projects line) */
  discord: {
    name: 'Discord bot', x: 215, y: 380, line: 'p', lx: 215, ly: 424,
    title: 'Discord bot',
    text: 'A bot for automating things on a Discord server, built while exploring bot development.',
    tl: 'Area', tags: ['Bot development', 'Automation']
  },
  unity: {
    name: 'Survival game', x: 985, y: 380, line: 'p', icon: 'floppy', ix: 985, iy: 442, lx: 985, ly: 350,
    title: 'Unity survival game',
    text: 'A survival game made in Unity: my way into game development, interactive environments and gameplay code.',
    tags: ['Unity']
  },
  arduino: {
    name: 'Arduino lab', x: 90, y: 380, line: 'p', lx: 90, ly: 350,
    title: 'Arduino prototypes',
    text: 'Three hardware experiments on Arduino: a dehumidifier prototype, a mood display and a motion-detector alarm. Small builds for learning embedded systems hands-on.',
    tags: ['Arduino', 'Embedded systems']
  },

  /* ---- Journey line: college and community ---- */
  c12: {
    name: 'LTCE', x: 600, y: 160, line: 'j', kind: 'inter', icon: 'cap', ix: 600, iy: 104, lx: 618, ly: 198, la: 'start',
    title: 'Computer Science & Engineering (AI & ML)', date: 'Second year',
    text: 'Lokmanya Tilak College of Engineering, Koparkhairane, Navi Mumbai (University of Mumbai), specialising in Artificial Intelligence and Machine Learning.',
    tags: ['AI & ML', 'University of Mumbai']
  },
  intern: {
    name: 'Internship', x: 600, y: 510, line: 'j', icon: 'brief', ix: 800, iy: 505, lx: 622, ly: 518,
    title: 'My résumé (first internship loading…)', date: 'Next stop',
    text: 'This station is reserved for my first internship. Until then, my résumé waits here with my skills, projects and education on one page. Click the briefcase on the map to open it any time.',
    tags: ['Résumé', 'Open to internships'], resume: 1
  },
  contact: {
    name: 'Contact', x: 600, y: 615, line: 'j', kind: 'end', icon: 'arcade', ix: 540, iy: 600, lx: 640, ly: 623,
    title: 'End of the line: say hi',
    text: 'Open to internships, collaborations and conversations about software, AI and automation.'
  },

  /* ---- Skills line ---- */
  py: {
    name: 'Python', x: 220, y: 160, line: 's', icon: 'snake', ix: 220, iy: 106, lx: 220, ly: 200,
    title: 'Python',
    text: 'My main language: modular applications, automation scripts, API integrations and bots. NiftyBot is the biggest thing I\'ve built with it.',
    tags: ['Modular apps', 'Automation', 'Scheduled tasks']
  },
  ai: {
    name: 'AI & ML', x: 410, y: 160, line: 's', lx: 410, ly: 200,
    title: 'AI & machine learning',
    text: 'My academic specialisation. I\'m interested in how AI can power useful products, like the recommendation side of KrishiSetu.',
    tags: ['Specialisation', 'Recommendations', 'AI-assisted products']
  },
  apis: {
    name: 'APIs & bots', x: 790, y: 160, line: 's', lx: 790, ly: 200,
    title: 'APIs, bots & automation',
    text: 'Connecting software to real services: a broker API with access-token handling, Telegram and Discord bots, and tasks scheduled around market candles.',
    tags: ['REST APIs', 'KiteConnect', 'Telegram Bot API', 'Signal logic']
  },
  web: {
    name: 'Web & tools', x: 980, y: 160, line: 's', lx: 980, ly: 200,
    title: 'Web development & tools',
    text: 'Websites and web apps, including this portfolio: a pixel-art metro map in plain HTML, CSS and JavaScript. Day to day I work in VS Code with Git and GitHub, on Windows and Linux Mint.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Git & GitHub']
  }
};
