// Larry Wizard — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_wizard',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Wizard", "outfit": "plainCoat", "top": "#3a2a6b", "trousers": "#241a45", "hat": "wizard", "hatColor": "#3a2a6b", "emblem": "star", "emblemColor": "#f2d13d", "prop": "staff", "propColor": "#7a4ac8", "ex": ["beard", "whitehair", "robe:#3a2a6b"]}),
};
