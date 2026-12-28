// Larry Elf Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_elf_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Elf Look", "outfit": "tee", "top": "#1d7a4a", "trousers": "#b23a3a", "hat": "elf", "emblem": "belt", "prop": "gift", "ex": ["boots:#5a3a22"], "hatColor": "#1d7a4a", "emblemColor": "#6b4226", "pattern": "stripesH", "patternColor": "#ffffff", "propColor": "#f2b33d"}),
};
