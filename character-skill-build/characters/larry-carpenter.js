// Larry Carpenter — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_carpenter',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Carpenter", "outfit": "shirt", "top": "#a8743c", "trousers": "#5a4632", "hat": "cap", "hatColor": "#8a5a2b", "emblem": "pockets", "emblemColor": "#7a4a26", "prop": "hammer", "propColor": "#8a97a5", "ex": ["apron:#8a5a2b"]}),
};
