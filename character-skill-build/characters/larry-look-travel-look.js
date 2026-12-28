// Larry Travel Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_travel_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Travel Look", "outfit": "shirt", "top": "#7ac8a8", "trousers": "#8a7a5e", "hat": "bucket", "emblem": "pockets", "prop": "camera", "ex": ["crossbody:#6b4226", "shades"], "hatColor": "#c9b98f", "emblemColor": "#6b7a5e", "propColor": "#232833", "shoes": "#5a3a22"}),
};
