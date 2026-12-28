// Larry Miner — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_miner',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Miner", "outfit": "shirt", "top": "#6b5a44", "trousers": "#3a3226", "hat": "helmet", "hatColor": "#f2b33d", "emblem": "pockets", "emblemColor": "#4a3f2e", "prop": "pickaxe", "propColor": "#8a97a5", "ex": ["boots:#2a2018", "beard"]}),
};
