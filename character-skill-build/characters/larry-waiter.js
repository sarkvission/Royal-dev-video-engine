// Larry Waiter — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_waiter',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Waiter", "outfit": "shirt", "top": "#ffffff", "trousers": "#151a24", "hat": "none", "hatColor": "#ffffff", "emblem": "bowtie", "emblemColor": "#151a24", "prop": "tray", "propColor": "#c9d2dc", "ex": ["apron:#151a24"]}),
};
