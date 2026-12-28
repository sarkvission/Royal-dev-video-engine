// Larry Principal — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_principal',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Principal", "outfit": "suit", "top": "#4a3a5a", "trousers": "#2a2438", "hat": "none", "hatColor": "#4a3a5a", "emblem": "tie", "emblemColor": "#f2b33d", "prop": "clipboard", "propColor": "#b9834f", "ex": ["glasses"]}),
};
