/* Stations: every stop on the map, in passport order. The key before the colon (central, vibe, …) is the station id.
   Fields are explained in CONTENT-GUIDE.md, section 3. Keep the ids central, contact and c12. */
export default {
  central: {
    name: 'Zych central', x: 800, y: 430, line: 'p', kind: 'hub', lx: 832, ly: 512,
    title: 'Welcome aboard',
    text: 'Hi, I\'m Zych, a Computer Science and Engineering student specialising in AI and ML. I like building things, understanding how they work and making them better. Ride the Projects line for what I\'ve built, Journey for college and what\'s next, and Skills for what I work with. In a hurry? The Express button gives you the one-page version.'
  },

  /* ---- Projects line: featured builds ---- */
  gdg: {
    name: 'GDG website', x: 110, y: 550, line: 'p', lx: 144, ly: 559, la: 'start',
    title: 'GDG on Campus LTCE: official website', date: 'Live · frontend UI/UX designer',
    text: 'My college\'s Google Developer Group site, made by a team of eight. I worked on frontend and UI/UX design, and I\'m credited on 8 of its 17 pages, including Partners and The website team, which I made on my own.',
    tl: 'My part', tags: ['UI/UX design', 'Frontend', '8 pages', 'Teamwork'], demo: 'https://gdg.ltce.live/'
  },
  vibe: {
    name: 'VibeCheck', x: 1060, y: 430, line: 'p', icon: 'window',
    title: 'VibeCheck: website quality review',
    text: 'Reviews a website before it ships, with vibe-coded sites in mind. It points out likely bugs and accessibility problems, and suggests how to fix them.',
    tl: 'What it checks', tags: ['Bugs', 'Accessibility', 'Overall quality']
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
    text: 'Helps farmers decide where to sell. It compares offers by real profit, not just the quoted price, by counting transport costs and demand, and matches farmers with suitable buyers.',
    tl: 'What it covers', tags: ['Market prices', 'Transport costs', 'Buyer matching']
  },
  campus: {
    name: 'Campus Connect', x: 290, y: 430, line: 'p', icon: 'palette',
    title: 'Campus Connect: college event discovery',
    text: 'Puts college events in one place, so students can see what\'s on and find registration details without digging through group chats.',
    tl: 'What it covers', tags: ['Event listings', 'Registration info']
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
    text: 'A bot that automates tasks on a Discord server.',
    tags: ['Discord', 'Automation']
  },
  unity: {
    name: 'Survival game', x: 1370, y: 670, line: 'p', icon: 'floppy',
    title: 'Unity survival game',
    text: 'A survival game made in Unity, and my way into game development.',
    tags: ['Unity']
  },
  arduino: {
    name: 'Arduino lab', x: 480, y: 670, line: 'p',
    title: 'Arduino prototypes',
    text: 'Three hardware builds: a motion-detector alarm, a mood display and a dehumidifier prototype.',
    tags: ['Arduino', 'Electronics']
  },

  /* ---- Journey line: college and community ---- */
  c12: {
    name: 'LTCE', x: 800, y: 175, line: 'j', kind: 'inter', icon: 'cap', lx: 826, ly: 218,
    title: 'B.Tech, Computer Science & Engineering (AI & ML)', date: 'Second year',
    text: 'Lokmanya Tilak College of Engineering, Koparkhairane, Navi Mumbai (University of Mumbai), specialising in Artificial Intelligence and Machine Learning.',
    tags: ['AI & ML', 'University of Mumbai']
  },
  intern: {
    name: 'Internship', express: false, x: 800, y: 580, line: 'j', icon: 'brief', ix: 725, iy: 580, lx: 830, ly: 589,
    title: 'My résumé (first internship loading…)', date: 'Next stop',
    text: 'This stop is reserved for my first internship. My résumé lives here too: click the button, or the briefcase on the map.',
    tags: ['Open to internships'], resume: 1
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
    text: 'My main language. I use it for bots, automation and working with APIs. NiftyBot is the biggest thing I\'ve built with it.',
    tl: 'Used for', tags: ['Bots', 'Automation', 'API integrations']
  },
  ai: {
    name: 'AI & ML', x: 540, y: 175, line: 's',
    title: 'AI & machine learning',
    text: 'What I\'m specialising in at college. I want to use it in useful products, starting with ideas like KrishiSetu.',
    tl: 'Status', tags: ['Learning']
  },
  apis: {
    name: 'APIs & automation', x: 1060, y: 175, line: 's',
    title: 'APIs, bots & automation',
    text: 'Connecting code to real services: a broker API with access-token handling, a Telegram bot, a Discord bot and scheduled jobs.',
    tags: ['REST APIs', 'KiteConnect', 'Telegram Bot API']
  },
  web: {
    name: 'Web & tools', x: 1400, y: 265, line: 's',
    title: 'Web development & tools',
    text: 'I design and build for the web: UI/UX and frontend on the GDG LTCE website, and this site in plain HTML, CSS and JavaScript. Day to day I use VS Code, Git and GitHub on Windows and Linux Mint.',
    tags: ['HTML', 'CSS', 'JavaScript', 'UI/UX design', 'Git & GitHub']
  }
};
