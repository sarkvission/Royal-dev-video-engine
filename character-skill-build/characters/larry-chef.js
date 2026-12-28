// Larry Chef — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_chef',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Chef", "outfit": "shirt", "top": "#ffffff", "trousers": "#2a2f38", "hat": "chef", "hatColor": "#ffffff", "emblem": "bowtie", "emblemColor": "#d63a3a", "prop": "rollingPin", "propColor": "#e0b57e", "ex": ["apron:#f4f6f8", "moustache"]}),
};
