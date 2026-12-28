// Larry Rickshaw Driver — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_rickshaw_driver',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Rickshaw Driver", "outfit": "shirt", "top": "#3a8c5a", "trousers": "#5a4f38", "hat": "cap", "hatColor": "#2f6b45", "emblem": "pockets", "emblemColor": "#2f6b45", "prop": "wheel", "propColor": "#2a2f38", "ex": []}),
};
