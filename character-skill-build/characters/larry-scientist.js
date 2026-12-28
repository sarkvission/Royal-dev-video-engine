// Larry Scientist — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_scientist',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Scientist", "outfit": "coat", "top": "#ffffff", "trousers": "#5a6472", "hat": "none", "hatColor": "#ffffff", "emblem": "pockets", "emblemColor": "#8a97a5", "prop": "flask", "propColor": "#2fbf71", "ex": ["glasses"]}),
};
