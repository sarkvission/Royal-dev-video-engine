// Larry Clerk — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_clerk',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Clerk", "outfit": "shirt", "top": "#dfe9f5", "trousers": "#39445a", "hat": "none", "hatColor": "#dfe9f5", "emblem": "pockets", "emblemColor": "#6f86a6", "prop": "clipboard", "propColor": "#b9834f", "ex": ["glasses"]}),
};
