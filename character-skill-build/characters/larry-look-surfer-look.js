// Larry Surfer Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_surfer_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Surfer Look", "outfit": "tee", "top": "#7ae0f5", "trousers": "#f2762e", "hat": "none", "emblem": "graphicWave", "prop": "surfboard", "ex": ["shades"], "emblemColor": "#1d6bb5", "propColor": "#f7c948", "shoes": "#f28c28"}),
};
