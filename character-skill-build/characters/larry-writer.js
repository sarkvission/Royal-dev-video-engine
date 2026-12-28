// Larry Writer — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_writer',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Writer", "outfit": "shirt", "top": "#6b5a44", "trousers": "#39445a", "hat": "none", "hatColor": "#6b5a44", "emblem": "pockets", "emblemColor": "#4a3f2e", "prop": "book", "propColor": "#8c2a2a", "ex": ["glasses"]}),
};
