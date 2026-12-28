// Larry Mountaineer — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_mountaineer',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Mountaineer", "outfit": "hoodie", "top": "#e84a2a", "trousers": "#39445a", "hat": "beanie", "hatColor": "#2f4b7c", "emblem": "vest", "emblemColor": "#f2b33d", "prop": "pickaxe", "propColor": "#8a97a5", "ex": ["boots:#2a2f38", "glasses"]}),
};
