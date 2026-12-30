/* Your details: name, role and intro (HUD, Express mode, boarding pass), contact email, résumé link,
   link buttons and the number tiles in Express mode. See CONTENT-GUIDE.md, section 1. */
export default {
  /* Your full name, used in Express */
  name: 'Adi Shenoy',
  /* Your name on the Scenic route (boarding pass) */
  nick: 'Zych',
  role: 'B.Tech CSE (AI & ML) student · Python, automation & web',
  summary: 'I build Python bots and automation, including a trading bot built on Zerodha\'s KiteConnect API, plus web apps and Arduino hardware. Second-year B.Tech student in Computer Science and Engineering (AI & ML) at LTCE, Navi Mumbai.',
  /* Public contact email */
  email: 'adishenoy0807@gmail.com',
  /* Link to your résumé PDF. '#' means not added yet. */
  resume: '#',
  /* Buttons in Express mode: ['Label', 'URL']. */
  links: [
    ['GitHub', 'https://github.com/adishenoy0807'],
    ['LinkedIn', 'https://www.linkedin.com/in/adishenoy0807/']
  ],
  /* Accounts behind the live rows in data/activity.js. repo is the one shown as Latest commit. */
  accounts: { github: 'adishenoy0807', repo: 'adishenoy0807.github.io', leetcode: 'adishenoy' },
  /* Optional extras: delete the // at the start of a line to use it. */
  // available: 'Open to summer 2027 internships',   // green pill at the top of Express mode
  // contactText: 'Drop me a line…',                  // Express contact text (default: the Contact station's text)
  // season: 'rain',                                  // force one seasonal effect all year
  /* Number tiles in Express mode: ['value', 'label'] */
  stats: [
    ['10', 'Projects & experiments'],
    ['3', 'Arduino prototypes'],
    ['2', 'APIs behind NiftyBot'],
    ['0', 'Frameworks used on this site']
  ],
  /* Note under the Departures board and the Coding activity section in Express. Set it to '' to hide it. */
  activityNote: 'Live from GitHub and LeetCode.',
  /* Secrets hint: a small note shown once to new visitors on the map, nudging them to click around and find the easter eggs.
     Set it to '' to turn it off. */
  secretsHint: 'Almost everything on this map does something. Click whatever catches your eye and see what happens.'
};
