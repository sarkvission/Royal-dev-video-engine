// Larry Runner — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_runner',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Runner", "outfit": "tee", "top": "#e84a2a", "trousers": "#151a24", "hat": "bandana", "hatColor": "#e84a2a", "emblem": "medal", "emblemColor": "#2f4b7c", "prop": "none", "propColor": "#ffffff", "ex": []}),
};
