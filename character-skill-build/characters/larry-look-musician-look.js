// Larry Musician Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_musician_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Musician Look", "outfit": "shirt", "top": "#7a2a6b", "trousers": "#232833", "hat": "fedora", "emblem": "chainThin", "prop": "guitar", "ex": ["shades"], "hatColor": "#232833", "emblemColor": "#f2b33d", "propColor": "#8a5a2b", "shoes": "#15151c"}),
};
