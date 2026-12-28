// Larry Librarian — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_librarian',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Librarian", "outfit": "shirt", "top": "#7a6a9c", "trousers": "#39445a", "hat": "none", "hatColor": "#7a6a9c", "emblem": "none", "emblemColor": "#f2b33d", "prop": "book", "propColor": "#3a7a4a", "ex": ["glasses"]}),
};
