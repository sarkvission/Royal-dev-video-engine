// Larry Tabla Player — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_tabla_player',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Tabla Player", "outfit": "plainCoat", "top": "#e8dcc0", "trousers": "#d9c9a8", "hat": "turban", "hatColor": "#c83a7a", "emblem": "scarf", "emblemColor": "#c83a7a", "prop": "tabla", "propColor": "#8c5a3a", "ex": []}),
};
