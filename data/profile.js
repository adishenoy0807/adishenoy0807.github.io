/* Your details: name, role and intro (HUD, Express mode, boarding pass), contact email, résumé link,
   link buttons and the number tiles in Express mode. See CONTENT-GUIDE.md, section 1. */
export default {
  /* Your full name, used in Express */
  name: 'Adi Shenoy',
  /* Your name on the Scenic route (boarding pass) */
  nick: 'Zych',
  role: 'CSE (AI & ML) student · software, automation & AI',
  summary: 'Computer Science and Engineering student specialising in AI and ML. I build practical software (web apps, Python automation, bots and the odd hardware prototype) and enjoy turning ideas into working projects.',
  /* Placeholder: replace with your real email */
  email: 'adi@example.com',
  /* Link to your résumé PDF. '#' means not added yet. */
  resume: '#',
  /* Buttons in Express mode: ['Label', 'URL']. LinkedIn is a placeholder until the real profile URL is added. */
  links: [
    ['GitHub', 'https://github.com/adishenoy0807'],
    ['LinkedIn', 'https://www.linkedin.com/']
  ],
  /* Optional extras: delete the // at the start of a line to use it. */
  // available: 'Open to summer 2027 internships',   // green pill at the top of Express mode
  // contactText: 'Drop me a line…',                  // Express contact text (default: the Contact station's text)
  // season: 'rain',                                  // force one seasonal effect all year
  /* Number tiles in Express mode: ['value', 'label'] */
  stats: [
    ['9', 'Projects & experiments'],
    ['12', 'NiftyBot modules'],
    ['3', 'Arduino prototypes'],
    ['AI & ML', 'Specialisation']
  ],
  /* Secrets hint: a small note shown once to new visitors on the map, nudging them to click around and find the easter eggs.
     Set it to '' to turn it off. */
  secretsHint: 'Almost everything on this map does something. Click whatever catches your eye and see what happens.'
};
