// Larry Skater Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_skater_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Skater Look", "outfit": "tee", "top": "#2fbf71", "trousers": "#8a6a42", "hat": "capBack", "emblem": "graphicMountain", "prop": "skateboard", "ex": [], "hatColor": "#232833", "emblemColor": "#ffffff", "propColor": "#2fbf71", "shoes": "#f4f4f2"}),
};
