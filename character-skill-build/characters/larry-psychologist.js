// Larry Psychologist — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_psychologist',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Psychologist", "outfit": "plainCoat", "top": "#7a6a9c", "trousers": "#4a4066", "hat": "none", "hatColor": "#7a6a9c", "emblem": "heart", "emblemColor": "#e84a8c", "prop": "clipboard", "propColor": "#b9834f", "ex": ["glasses"]}),
};
