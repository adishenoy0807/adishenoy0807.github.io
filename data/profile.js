/* Your details: name, role and intro (HUD, Express mode, boarding pass), contact email, résumé link,
   link buttons and the number tiles in Express mode. See CONTENT-GUIDE.md, section 1. */
export default {
  name: 'Zych',
  role: 'Computer engineering student · web & game developer',
  summary: 'I build playful, fast web experiences and small games. Currently learning full-stack development and looking for internships and collaborations.',
  email: 'zych@example.com',
  /* Link to your résumé PDF. '#' means not added yet. */
  resume: '#',
  /* Buttons in Express mode: ['Label', 'URL'] */
  links: [
    ['GitHub', 'https://github.com/'],
    ['LinkedIn', 'https://www.linkedin.com/'],
    ['LeetCode', 'https://leetcode.com/']
  ],
  /* Optional extras: delete the // at the start of a line to use it. */
  // available: 'Open to summer 2027 internships',   // green pill at the top of Express mode
  // contactText: 'Drop me a line…',                  // Express contact text (default: the Contact station's text)
  // season: 'rain',                                  // force one seasonal effect all year
  /* Number tiles in Express mode: ['value', 'label'] */
  stats: [
    ['3', 'Projects built'],
    ['1', 'Hackathon'],
    ['150+', 'Problems solved'],
    ['2027', 'Next stop: more']
  ],
  /* Secrets hint: a small note shown once to new visitors on the map, nudging them to click around and find the easter eggs.
     Set it to '' to turn it off. */
  secretsHint: 'Almost everything on this map does something. Click whatever catches your eye and see what happens.'
};
