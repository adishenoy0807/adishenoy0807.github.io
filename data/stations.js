/* Stations: every stop on the map, in passport order. The key before the colon (central, vibe, …) is the station id.
   Fields are explained in CONTENT-GUIDE.md, section 3. Keep the ids central, contact and c12. */
export default {
  central: {
    name: 'Zych central', x: 600, y: 380, line: 'p', kind: 'hub', lx: 634, ly: 458,
    title: 'Welcome aboard',
    text: 'Hi, I\'m Adi, a Computer Science and Engineering student specialising in AI and ML. I like building things, understanding how they work and making them better. Ride the Projects line for my main builds, the Labs branch for experiments, Journey for college and community, and Skills for what I work with. In a hurry? The Express button gives you the one-page version.'
  },

  /* ---- Projects line: featured builds ---- */
  vibe: {
    name: 'VibeCheck', x: 800, y: 380, line: 'p', icon: 'window', ix: 800, iy: 318, lx: 800, ly: 424,
    title: 'VibeCheck: website quality review',
    text: 'A platform that reviews websites, especially ones built through vibe coding, and suggests how to make them better. It points out likely bugs and accessibility issues so developers can catch weak spots before they deploy.',
    tl: 'Focus', tags: ['Bug spotting', 'Accessibility', 'Fix suggestions']
  },
  nifty: {
    name: 'NiftyBot', x: 960, y: 380, line: 'p', icon: 'laptop', ix: 960, iy: 318, lx: 960, ly: 424,
    title: 'NiftyBot: automated trading system', date: 'In development · paper trading',
    text: 'A modular Python trading system for Indian markets and options workflows. It reads 15-minute candles through Zerodha KiteConnect, generates EMA 20/50 crossover signals, plans each trade with a stop-loss and target, and reports through a Telegram bot. Separate modules handle market data, signals, orders, risk and logging, and it runs in paper-trading mode while in development.',
    tags: ['Python', 'Zerodha KiteConnect', 'Telegram Bot API']
  },
  krishi: {
    name: 'KrishiSetu', x: 400, y: 380, line: 'p', icon: 'trophy', ix: 400, iy: 318, lx: 400, ly: 424,
    title: 'KrishiSetu: market intelligence for farmers', date: 'Smart India Hackathon problem',
    text: 'A farmer-focused platform for deciding where to sell. It is designed to compare selling opportunities using market prices and demand, factor in transport and logistics so the comparison is about profit rather than the quoted price, match farmers with suitable buyers, and back it all with AI-driven recommendations.',
    tl: 'Focus', tags: ['Price & demand', 'Buyer matching', 'Logistics-aware profit']
  },
  campus: {
    name: 'Campus Connect', x: 200, y: 380, line: 'p', kind: 'inter', lx: 182, ly: 418, la: 'end',
    title: 'Campus Connect: college event discovery',
    text: 'A college-focused platform that brings campus events into one place, so students can discover what\'s on and reach registration information without hunting through group chats.',
    tl: 'Focus', tags: ['Event discovery', 'Campus life']
  },
  soon: {
    name: 'Opening 2027', x: 1100, y: 380, line: 'u', kind: 'soon', icon: 'cone', ix: 1030, iy: 330, lx: 1100, ly: 424,
    title: 'Track under construction', date: 'Coming soon',
    text: 'New projects are being built on this stretch of line. Check back soon: this map grows with every build.'
  },

  /* ---- Labs line: smaller builds and experiments ---- */
  discord: {
    name: 'Discord bot', x: 200, y: 490, line: 'l', lx: 222, ly: 498,
    title: 'Discord bot',
    text: 'A bot for automating things on a Discord server, built while exploring bot development.',
    tl: 'Area', tags: ['Bot development', 'Automation']
  },
  unity: {
    name: 'Survival game', x: 300, y: 600, line: 'l', icon: 'floppy', ix: 300, iy: 545, lx: 300, ly: 640,
    title: 'Unity survival game',
    text: 'A survival game made in Unity: my way into game development, interactive environments and gameplay code.',
    tags: ['Unity']
  },
  arduino: {
    name: 'Arduino lab', x: 450, y: 600, line: 'l', lx: 450, ly: 640,
    title: 'Arduino prototypes',
    text: 'Three hardware experiments on Arduino: a dehumidifier prototype, a mood display and a motion-detector alarm. Small builds for learning embedded systems hands-on.',
    tags: ['Arduino', 'Embedded systems']
  },

  /* ---- Journey line: college and community ---- */
  c12: {
    name: 'LTCE', x: 600, y: 110, line: 'j', icon: 'cap', ix: 600, iy: 56, lx: 622, ly: 118,
    title: 'Computer Science & Engineering (AI & ML)', date: 'Second year',
    text: 'Lokmanya Tilak College of Engineering, Koparkhairane, Navi Mumbai (University of Mumbai), specialising in Artificial Intelligence and Machine Learning. I also take part in AIMSA (AI & ML Student Association) activities, including alumni talks.',
    tags: ['AI & ML', 'University of Mumbai']
  },
  gdg: {
    name: 'GDG LTCE', x: 600, y: 220, line: 'j', kind: 'inter', lx: 578, ly: 256, la: 'end',
    title: 'Google Developer Groups, LTCE',
    text: 'I work with the chapter\'s editorial team, coordinating between organisers and the content, technical and event teams, and helping plan weekly tech content from research to publishing. I\'ve also taken part in GDG × Hacktoberfest orientation and meetups. This is where my Journey and Skills lines meet.',
    tags: ['Team coordination', 'Content planning', 'Collaboration']
  },
  tark: {
    name: 'Tuesday Tark', x: 600, y: 300, line: 'j', icon: 'palette', ix: 664, iy: 296, lx: 578, ly: 308, la: 'end',
    title: 'Tuesday Tark: weekly tech reels', date: 'Every week',
    text: 'A weekly series of 40–45 second reels on tech topics. I took a lead role in coordinating it: the technical team researches and suggests topics, the content team produces them, and I keep research, production, editing and publishing on schedule. We\'re also exploring a distinctive visual style and AI-assisted production.',
    tags: ['Technical communication', 'Weekly deadlines', 'Short-form video']
  },
  intern: {
    name: 'Internship', x: 600, y: 520, line: 'j', icon: 'brief', ix: 790, iy: 512, lx: 622, ly: 528,
    title: 'My résumé (first internship loading…)', date: 'Next stop',
    text: 'This station is reserved for my first internship. Until then, my résumé waits here with my skills, projects and education on one page. Click the briefcase on the map to open it any time.',
    tags: ['Résumé', 'Open to internships'], resume: 1
  },
  contact: {
    name: 'Contact', x: 600, y: 620, line: 'j', kind: 'end', icon: 'arcade', ix: 540, iy: 606, lx: 640, ly: 628,
    title: 'End of the line: say hi',
    text: 'Open to internships, collaborations and conversations about software, AI and automation.'
  },

  /* ---- Skills line ---- */
  py: {
    name: 'Python', x: 330, y: 220, line: 's', icon: 'snake', ix: 330, iy: 162, lx: 330, ly: 262,
    title: 'Python',
    text: 'My main language: modular applications, automation scripts, API integrations and bots. NiftyBot is the biggest thing I\'ve built with it.',
    tags: ['Modular apps', 'Automation', 'Scheduled tasks']
  },
  ai: {
    name: 'AI & ML', x: 790, y: 220, line: 's', lx: 790, ly: 262,
    title: 'AI & machine learning',
    text: 'My academic specialisation. I\'m interested in how AI can power useful products, like the recommendation side of KrishiSetu.',
    tags: ['Specialisation', 'Recommendations', 'AI-assisted products']
  },
  apis: {
    name: 'APIs & bots', x: 950, y: 220, line: 's', lx: 950, ly: 262,
    title: 'APIs, bots & automation',
    text: 'Connecting software to real services: a broker API with access-token handling, Telegram and Discord bots, and tasks scheduled around market candles.',
    tags: ['REST APIs', 'KiteConnect', 'Telegram Bot API', 'Signal logic']
  },
  web: {
    name: 'Web & tools', x: 1100, y: 220, line: 's', lx: 1100, ly: 262,
    title: 'Web development & tools',
    text: 'Websites and web apps, including this portfolio: a pixel-art metro map in plain HTML, CSS and JavaScript. Day to day I work in VS Code with Git and GitHub, on Windows and Linux Mint.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Git & GitHub']
  }
};
