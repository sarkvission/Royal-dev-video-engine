// Larry Milkman — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_milkman',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Milkman", "outfit": "shirt", "top": "#ffffff", "trousers": "#7a8aa5", "hat": "cap", "hatColor": "#ffffff", "emblem": "pockets", "emblemColor": "#8a97a5", "prop": "milkCan", "propColor": "#c9d2dc", "ex": []}),
};
