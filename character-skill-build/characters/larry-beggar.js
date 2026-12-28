// Larry Bhikhari — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_beggar',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Bhikhari", "outfit": "tee", "top": "#8a7a62", "trousers": "#5f5546", "hat": "none", "hatColor": "#8a7a62", "emblem": "patches", "emblemColor": "#6b5f4c", "prop": "bowl", "propColor": "#a8743c", "ex": ["beard", "torn"], "smile": 0.1, "stoop": 0.55}),
};
