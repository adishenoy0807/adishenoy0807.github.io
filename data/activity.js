/* Activity: rows on the Departures board and the Coding activity cards in Express mode.
   Each row is [destination, details, status]. A 4th item names a live source (js/features/live-activity.js):
   the details and status here then only show while it loads. Accounts are set in data/profile.js. */
export default [
  ['GitHub', 'Fetching contributions…', 'Loading', 'contributions'],
  ['Streak', 'Fetching contributions…', 'Loading', 'streak'],
  ['LeetCode', 'Fetching solved problems…', 'Loading', 'leetcode'],
  ['Latest commit', 'Fetching the latest commit…', 'Loading', 'commit'],
  ['Now learning', 'Next.js and Three.js', 'Exams delay']
];
