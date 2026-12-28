// Larry Weightlifter — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_weightlifter',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Weightlifter", "outfit": "tee", "top": "#2a2f38", "trousers": "#d63a3a", "hat": "bandana", "hatColor": "#2a2f38", "emblem": "belt", "emblemColor": "#8c2a2a", "prop": "dumbbell", "propColor": "#2a2f38", "ex": [], "wide": 1.4}),
};
