// Larry Vintage Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_vintage_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Vintage Look", "outfit": "shirt", "top": "#e8dcbc", "trousers": "#6b4226", "hat": "fedora", "emblem": "suspenders", "prop": "none", "ex": ["glasses"], "hatColor": "#6b4226", "emblemColor": "#8a5a2b", "shoes": "#5a3a22"}),
};
