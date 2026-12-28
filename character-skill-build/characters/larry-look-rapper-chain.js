// Larry Rapper Chain Cap — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_rapper_chain',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Rapper Chain Cap", "outfit": "tee", "top": "#15151c", "trousers": "#232833", "hat": "capBack", "emblem": "chain", "prop": "mic", "ex": ["shades"], "hatColor": "#f2b33d", "emblemColor": "#f2b33d", "propColor": "#c9d2dc", "shoes": "#f2b33d"}),
};
