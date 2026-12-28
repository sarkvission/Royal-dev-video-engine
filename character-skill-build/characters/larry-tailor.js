// Larry Tailor — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_tailor',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Tailor", "outfit": "shirt", "top": "#8c5a3a", "trousers": "#39445a", "hat": "none", "hatColor": "#8c5a3a", "emblem": "pockets", "emblemColor": "#6b4226", "prop": "needle", "propColor": "#d63a3a", "ex": ["glasses"]}),
};
