// Larry Hacker — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_hacker',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Hacker", "outfit": "hoodie", "top": "#151a24", "trousers": "#232833", "hat": "hood", "hatColor": "#151a24", "emblem": "bolt", "emblemColor": "#2fbf71", "prop": "laptop", "propColor": "#232833", "ex": ["glasses"]}),
};
