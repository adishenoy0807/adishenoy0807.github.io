/* Stations: every stop on the map, in passport order. The key before the colon (central, vibe, …) is the station id.
   Fields are explained in CONTENT-GUIDE.md, section 3. Keep the ids central, contact and c12. */
export default {
  central: {
    name: 'Zych central', x: 800, y: 430, line: 'p', kind: 'hub', lx: 832, ly: 512,
    title: 'Welcome aboard',
    text: 'Hi, I\'m Zych, a Computer Science and Engineering student specialising in AI and ML. I like building things, understanding how they work and making them better. Ride the Projects line for what I\'ve built, Journey for college and what\'s next, and Skills for what I work with. In a hurry? The Express button gives you the one-page version.'
  },

  /* ---- Projects line: featured builds ---- */
  vibe: {
    name: 'VibeCheck', x: 1060, y: 430, line: 'p', icon: 'window',
    title: 'VibeCheck: website quality review',
    text: 'A platform that reviews websites, especially ones built through vibe coding, and suggests how to make them better. It points out likely bugs and accessibility issues so developers can catch weak spots before they deploy.',
    tl: 'Focus', tags: ['Bug spotting', 'Accessibility', 'Fix suggestions']
  },
  nifty: {
    name: 'NiftyBot', x: 1310, y: 430, line: 'p', icon: 'laptop',
    title: 'NiftyBot: Python trading bot', date: 'In development',
    text: 'A trading bot in Python. It connects to Zerodha through the KiteConnect API for market data and orders, and sends updates and takes commands over Telegram. A scheduler runs it, and each job lives in its own module.',
    tags: ['Python', 'KiteConnect API', 'Telegram Bot API', 'Scheduler']
  },
  krishi: {
    name: 'KrishiSetu', x: 540, y: 430, line: 'p', icon: 'trophy',
    title: 'KrishiSetu: market intelligence for farmers', date: 'Smart India Hackathon problem',
    text: 'A farmer-focused platform for deciding where to sell. It is designed to compare selling opportunities using market prices and demand, factor in transport and logistics so the comparison is about profit rather than the quoted price, match farmers with suitable buyers, and back it all with AI-driven recommendations.',
    tl: 'Focus', tags: ['Price & demand', 'Buyer matching', 'Logistics-aware profit']
  },
  campus: {
    name: 'Campus Connect', x: 290, y: 430, line: 'p', icon: 'palette',
    title: 'Campus Connect: college event discovery',
    text: 'A college-focused platform that brings campus events into one place, so students can discover what\'s on and reach registration information without hunting through group chats.',
    tl: 'Focus', tags: ['Event discovery', 'Campus life']
  },
  site: {
    name: 'This site', x: 1490, y: 550, line: 'p', lx: 1456, ly: 559, la: 'end',
    title: 'Zych Metro: this portfolio', date: 'Live',
    text: 'The site you\'re on: a metro map drawn in code, a train that follows every curve, two mini-games, hidden easter eggs and a one-page Express mode. Hand-built with no frameworks and no build step.',
    tags: ['JavaScript', 'SVG', 'CSS', 'GitHub Pages'], code: 'https://github.com/adishenoy0807/adishenoy0807.github.io'
  },
  soon: {
    name: 'Opening 2027', express: false, x: 1120, y: 670, line: 'u', kind: 'soon', icon: 'cone',
    title: 'Track under construction', date: 'Coming soon',
    text: 'New projects are being built on this stretch of line. Check back soon: this map grows with every build.'
  },

  /* Smaller builds and experiments (same Projects line) */
  discord: {
    name: 'Discord bot', x: 240, y: 670, line: 'p',
    title: 'Discord bot',
    text: 'A bot for automating things on a Discord server, built while exploring bot development.',
    tl: 'Area', tags: ['Bot development', 'Automation']
  },
  unity: {
    name: 'Survival game', x: 1370, y: 670, line: 'p', icon: 'floppy',
    title: 'Unity survival game',
    text: 'A survival game made in Unity: my way into game development, interactive environments and gameplay code.',
    tags: ['Unity']
  },
  arduino: {
    name: 'Arduino lab', x: 480, y: 670, line: 'p',
    title: 'Arduino prototypes',
    text: 'Three hardware experiments on Arduino: a dehumidifier prototype, a mood display and a motion-detector alarm. Small builds for learning embedded systems hands-on.',
    tags: ['Arduino', 'Embedded systems']
  },

  /* ---- Journey line: college and community ---- */
  c12: {
    name: 'LTCE', x: 800, y: 175, line: 'j', kind: 'inter', icon: 'cap', lx: 826, ly: 218,
    title: 'Computer Science & Engineering (AI & ML)', date: 'Second year',
    text: 'Lokmanya Tilak College of Engineering, Koparkhairane, Navi Mumbai (University of Mumbai), specialising in Artificial Intelligence and Machine Learning.',
    tags: ['AI & ML', 'University of Mumbai']
  },
  intern: {
    name: 'Internship', express: false, x: 800, y: 580, line: 'j', icon: 'brief', ix: 725, iy: 580, lx: 830, ly: 589,
    title: 'My résumé (first internship loading…)', date: 'Next stop',
    text: 'This station is reserved for my first internship. Until then, my résumé waits here with my skills, projects and education on one page. Click the briefcase on the map to open it any time.',
    tags: ['Résumé', 'Open to internships'], resume: 1
  },
  contact: {
    name: 'Contact', x: 800, y: 735, line: 'j', kind: 'end', icon: 'arcade', ix: 725, iy: 725, lx: 846, ly: 744,
    title: 'End of the line: say hi',
    text: 'Open to internships, collaborations and conversations about software, AI and automation.'
  },

  /* ---- Skills line ---- */
  py: {
    name: 'Python', x: 200, y: 265, line: 's', icon: 'snake',
    title: 'Python',
    text: 'My main language: modular applications, automation scripts, API integrations and bots. NiftyBot is the biggest thing I\'ve built with it.',
    tags: ['Modular apps', 'Automation', 'Scheduled tasks']
  },
  ai: {
    name: 'AI & ML', x: 540, y: 175, line: 's',
    title: 'AI & machine learning',
    text: 'My academic specialisation. I\'m interested in how AI can power useful products, like the recommendation side of KrishiSetu.',
    tags: ['Specialisation', 'Recommendations', 'AI-assisted products']
  },
  apis: {
    name: 'APIs & bots', x: 1060, y: 175, line: 's',
    title: 'APIs, bots & automation',
    text: 'Connecting software to real services: a broker API with access-token handling, Telegram and Discord bots, and scheduled tasks.',
    tags: ['REST APIs', 'KiteConnect', 'Telegram Bot API', 'Scheduling']
  },
  web: {
    name: 'Web & tools', x: 1400, y: 265, line: 's',
    title: 'Web development & tools',
    text: 'Websites and web apps, including this portfolio: a pixel-art metro map in plain HTML, CSS and JavaScript. Day to day I work in VS Code with Git and GitHub, on Windows and Linux Mint.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Git & GitHub']
  }
};
