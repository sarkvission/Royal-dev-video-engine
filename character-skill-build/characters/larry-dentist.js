// Larry Dentist — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_dentist',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Dentist", "outfit": "scrubs", "top": "#2a9cc8", "trousers": "#1d6b8c", "hat": "surgeonCap", "hatColor": "#2a9cc8", "emblem": "cross", "emblemColor": "#ffffff", "prop": "dentalMirror", "propColor": "#2a9cc8", "ex": []}),
};
