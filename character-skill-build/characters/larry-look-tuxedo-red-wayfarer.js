// Larry Tuxedo Red + Wayfarer glasses — hero glasses combo (2026-12-28).
// Glasses interchangeable ex accessory 'glassesWayfarer' hai: kisi bhi blazer/look ke ex me daal kar lag sakta hai. Gol/round nahi.
// Natural pair + juta approved 2026-12-29: ex 'naturalLegs' + 'shoeNaturalBlackRed' lock.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_tuxedo_red_wayfarer',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Tuxedo Red Wayfarer", "outfit": "suit", "top": "#b3122e", "trousers": "#b3122e", "hat": "none", "emblem": "tuxedo", "prop": "none", "ex": ["glassesWayfarer", "naturalLegs", "shoeNaturalBlackRed"], "emblemColor": "#b3122e", "inner": "#ffffff", "shoes": "#15151c"}),
};
