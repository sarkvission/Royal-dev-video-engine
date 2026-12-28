// Larry Veterinarian — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_veterinarian',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Veterinarian", "outfit": "scrubs", "top": "#3a8c5a", "trousers": "#2f6b45", "hat": "cap", "hatColor": "#2f6b45", "emblem": "heart", "emblemColor": "#d63a3a", "prop": "pills", "propColor": "#8a5a2b", "ex": ["steth"]}),
};
