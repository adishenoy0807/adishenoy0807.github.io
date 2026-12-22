/* Stations: every stop on the map, in passport order. The key before the colon (central, p1, …) is the station id.
   Fields are explained in CONTENT-GUIDE.md, section 3. Keep the ids central, contact and c12. */
export default {
  central: {
    name: 'Zych central', x: 600, y: 380, line: 'p', kind: 'hub', lx: 634, ly: 432,
    title: 'Welcome aboard',
    text: 'Hi, I\'m Zych. I build playful web experiences and games. Ride any line to explore my projects, journey and skills. In a hurry? The Express button gives you the one-page version.'
  },
  p1: {
    name: 'Project one', x: 250, y: 380, line: 'p', icon: 'floppy', ix: 250, iy: 318, lx: 250, ly: 424,
    title: 'Campus event finder', date: '2026',
    text: 'A web app that gathers college fests and club events in one place, with filters and reminders.',
    tags: ['React', 'Firebase', 'Tailwind'], demo: '#', code: '#'
  },
  hack: {
    name: 'Hackathon', x: 925, y: 380, line: 'p', icon: 'trophy', ix: 925, iy: 318, lx: 925, ly: 424,
    title: '24-hour hackathon build', date: '2026',
    text: 'Built a working prototype with a team of four in one night: idea, UI, backend and pitch.',
    tags: ['JavaScript', 'Node.js', 'Figma'], demo: '#', code: '#'
  },
  soon: {
    name: 'Opening 2027', x: 1095, y: 380, line: 'u', kind: 'soon', icon: 'cone', ix: 1030, iy: 330, lx: 1095, ly: 424,
    title: 'Track under construction', date: 'Coming soon',
    text: 'New projects are being built on this stretch of line. Check back soon: this map grows with every build.'
  },
  c12: {
    name: 'Class 12', x: 600, y: 110, line: 'j', icon: 'cap', ix: 600, iy: 56, lx: 622, ly: 118,
    title: 'Class 12, science stream', date: '2024',
    text: 'Where I wrote my first lines of code and got hooked on making things move on screen.'
  },
  club: {
    name: 'Coding club', x: 600, y: 220, line: 'j', kind: 'inter', icon: 'laptop', ix: 520, iy: 180, lx: 578, ly: 256, la: 'end',
    title: 'College coding club', date: '2025 – now',
    text: 'Weekly contests, workshops and team projects. This is where my Journey and Skills lines meet.',
    tags: ['Contests', 'Workshops', 'Teamwork']
  },
  intern: {
    name: 'Internship', x: 600, y: 520, line: 'j', icon: 'brief', ix: 790, iy: 512, lx: 622, ly: 528,
    title: 'My résumé (first internship loading…)', date: 'Next stop',
    text: 'No internship yet: this station is reserved for my first one. Until then, my résumé waits here with my skills, projects and education on one page. Click the briefcase on the map to open it any time.',
    tags: ['Résumé', 'Open to internships'], resume: 1
  },
  contact: {
    name: 'Contact', x: 600, y: 620, line: 'j', kind: 'end', icon: 'arcade', ix: 540, iy: 606, lx: 640, ly: 628,
    title: 'End of the line: say hi',
    text: 'Open to internships, freelance work and fun collaborations.'
  },
  py: {
    name: 'Python', x: 250, y: 600, line: 's', icon: 'snake', ix: 172, iy: 584, lx: 250, ly: 640,
    title: 'Python',
    text: 'Scripting, automation and problem solving.',
    tags: ['Automation', 'DSA', 'Pandas']
  },
  ui: {
    name: 'UI design', x: 860, y: 220, line: 's', icon: 'palette', ix: 860, iy: 160, lx: 860, ly: 262,
    title: 'UI design',
    text: 'Wireframes, pixel art and interfaces that feel good to use.',
    tags: ['Figma', 'Pixel art', 'Prototyping']
  },
  web: {
    name: 'Web dev', x: 1070, y: 220, line: 's', icon: 'window', ix: 1070, iy: 158, lx: 1070, ly: 262,
    title: 'Web development',
    text: 'Responsive sites and web apps, from layout to deployment.',
    tags: ['HTML', 'CSS', 'JavaScript', 'React']
  }
};
