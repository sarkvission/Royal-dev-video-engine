// Larry Journalist — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_journalist',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Journalist", "outfit": "shirt", "top": "#e8dcc0", "trousers": "#5a4f38", "hat": "cap", "hatColor": "#8a7a5a", "emblem": "none", "emblemColor": "#d63a3a", "prop": "phone", "propColor": "#2a2f38", "ex": ["idcard"]}),
};
