// Larry Comedian — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_comedian',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Comedian", "outfit": "tee", "top": "#f2b33d", "trousers": "#d63a3a", "hat": "clownWig", "hatColor": "#3a7bd5", "emblem": "star", "emblemColor": "#d63a3a", "prop": "mic", "propColor": "#2a2f38", "ex": ["clownnose"]}),
};
