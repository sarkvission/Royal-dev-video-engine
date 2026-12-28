// Larry Architect — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_architect',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Architect", "outfit": "shirt", "top": "#e8edf2", "trousers": "#39445a", "hat": "helmet", "hatColor": "#ffffff", "emblem": "pockets", "emblemColor": "#8a97a5", "prop": "clipboard", "propColor": "#b9834f", "ex": ["glasses", "idcard"]}),
};
