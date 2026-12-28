// Larry Doctor — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_doctor',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Doctor", "outfit": "coat", "top": "#ffffff", "trousers": "#39445a", "hat": "none", "hatColor": "#ffffff", "emblem": "none", "emblemColor": "#d63a3a", "prop": "clipboard", "propColor": "#b9834f", "ex": ["steth", "glasses"]}),
};
