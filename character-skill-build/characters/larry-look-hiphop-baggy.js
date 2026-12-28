// Larry Hip Hop Baggy — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_hiphop_baggy',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Hip Hop Baggy", "outfit": "tee", "top": "#f28c28", "trousers": "#3a6bb5", "hat": "snapback", "emblem": "graphicCrown", "prop": "none", "ex": ["crossbody:#232833"], "hatColor": "#3a6bb5", "emblemColor": "#ffffff", "wide": 1.3, "shoes": "#f4f4f2"}),
};
