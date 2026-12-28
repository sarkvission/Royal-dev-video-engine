// Larry Lawyer — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_lawyer',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Lawyer", "outfit": "suit", "top": "#2a2f38", "trousers": "#2a2f38", "hat": "none", "hatColor": "#2a2f38", "emblem": "tie", "emblemColor": "#2f4b7c", "prop": "briefcase", "propColor": "#5a3a22", "ex": ["glasses"]}),
};
