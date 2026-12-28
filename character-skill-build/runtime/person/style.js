// runtime/person/style.js — Larry Style/Prop actions (Sarkvission IP, 2026-12-28).
// Genuine real-world style gestures. Methods of RigSVG, installed by runtime/rig-svg.js.
import { clamp, mix } from './shared.js';

export default (RigSVG) => mix(RigSVG, class {
  /** Sunglasses utaarna: haath chehre tak, glasses gayab, haath neeche, smile. */
  removeSunglasses() {
    const t = this.tl(), s = this.s;
    this._faceFront(t);
    t.set(s, { tayR: 'nam' }, 0);
    t.to(s, { batR: 96, cangR: 68, dauY: 2, duration: 0.45, ease: 'sine.inOut' }, 0.05);
    t.to(s, { batR: 112, cangR: 90, duration: 0.3, ease: 'sine.inOut' }, 0.55);
    t.to(s, { sun: 0, itemR: 1, duration: 0.12 }, 0.9);
    t.to(s, { batR: 40, cangR: -60, dauY: 0, cuoi: 0.9, duration: 0.5, ease: 'sine.inOut' }, 1.05);
    t.set(s, { tayR: 'mo' }, 1.6);
    this._khep(t, 0.45, 1.7, { sun: 0, itemR: 0 });
    return t;
  }

  /** Mic pakad kar gaana: mutthi munh ke paas, shareer jhoomta hai, munh khulta-band hota hai. */
  micSing(hold = 2.4) {
    const t = this.tl(), s = this.s, N = this.NGHI;
    this._faceFront(t);
    this._ovPose(t, { R: [18, -168], L: [55, 40] }, { dau: N.dau + 5, dauY: -3, cuoi: 0.9, mayL: 0.7, mayR: 0.7 });
    t.set(s, { tayR: 'nam', tayL: 'xoe' }, 0.05);
    for (let a = 0.45; a < 0.45 + hold; a += 0.45) {
      t.to(s, { mieng: 0.75, chum: 0.15, dau: N.dau + 7, than: 2.5, duration: 0.22, ease: 'sine.inOut' }, a);
      t.to(s, { mieng: 0.25, dau: N.dau + 2, than: -2.5, duration: 0.23, ease: 'sine.inOut' }, a + 0.22);
    }
    this._khep(t, 0.45, 0.5 + hold);
    return t;
  }

  /** Cricket shot: stance me jhukna, dono haath ghuma kar shot marna, follow-through. */
  cricketShot() {
    const t = this.tl(), s = this.s, N = this.NGHI;
    t.to(s, { huong: 0.55, dauY: 6, than: 4, cuoi: 0.4, mayL: 0.85, mayR: 0.85, duration: 0.4, ease: 'power2.out' }, 0);
    this._ovPose(t, { L: [30, -70], R: [26, -80] }, {}, 0.4);
    t.set(s, { tayL: 'nam', tayR: 'nam' }, 0.05);
    t.to(s, { ovBatL: 120, ovCangL: 60, ovBatR: 115, ovCangR: 70, than: -6, dau: N.dau - 6, dauY: -4, duration: 0.32, ease: 'power3.out' }, 0.75);
    t.to(s, { cuoi: 1, mayL: 0.9, mayR: 0.9, duration: 0.25 }, 1.1);
    this._khep(t, 0.5, 1.7);
    return t;
  }

  /** Cap tip: haath maathe tak, halka jhukna — style wala salaam. */
  capTip() {
    const t = this.tl(), s = this.s, N = this.NGHI;
    this._faceFront(t);
    this._ovPose(t, { R: [120, 95] }, { dauY: 4, cuoi: 0.85, mayL: 0.6, mayR: 0.6 });
    t.set(s, { tayR: 'nam' }, 0.05);
    t.to(s, { dauY: 10, than: 3, duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 0.55);
    this._khep(t, 0.45, 1.5);
    return t;
  }

  /** Headphones groove: dono haath kaanon par, sir music par jhoomta hai. */
  headphonesGroove(hold = 2.2) {
    const t = this.tl(), s = this.s, N = this.NGHI;
    this._faceFront(t);
    this._ovPose(t, { L: [95, 130], R: [95, 130] }, { cuoi: 0.95, matY: 0.55, mayL: 0.5, mayR: 0.5 });
    t.set(s, { tayL: 'xoe', tayR: 'xoe' }, 0.05);
    for (let a = 0.45; a < 0.45 + hold; a += 0.4) {
      t.to(s, { dau: N.dau + 6, dauY: 3, than: 2, duration: 0.2, ease: 'sine.inOut' }, a);
      t.to(s, { dau: N.dau - 6, dauY: 3, than: -2, duration: 0.2, ease: 'sine.inOut' }, a + 0.2);
    }
    this._khep(t, 0.45, 0.5 + hold);
    return t;
  }

  /** Rose offer (khade hokar): haath aage badha kar gulab dena, halka jhukna. */
  roseOffer() {
    const t = this.tl(), s = this.s, N = this.NGHI;
    this._faceFront(t);
    t.set(s, { itemR: 1, tayR: 'nam' }, 0);
    this._ovPose(t, { R: [62, 18], L: [20, -128] }, { dau: N.dau + 4, dauY: 2, cuoi: 0.9, nhinX: 1.2, mayL: 0.65, mayR: 0.65 });
    t.set(s, { tayL: 'xoe' }, 0.05);
    t.to(s, { dauY: 8, than: 3.5, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 0.7);
    this._khep(t, 0.5, 1.9, { itemR: 1 });
    return t;
  }

  /** Hair style: haath baalon par pherna, fir style pose me smile. */
  hairStyle() {
    const t = this.tl(), s = this.s, N = this.NGHI;
    this._faceFront(t);
    this._ovPose(t, { R: [135, 105] }, { dauY: 3, cuoi: 0.6 });
    t.set(s, { tayR: 'xoe' }, 0.05);
    t.to(s, { ovBatR: 150, ovCangR: 60, dau: N.dau - 5, dauY: -3, duration: 0.45, ease: 'sine.inOut' }, 0.55);
    t.to(s, { ovBatR: 52, ovCangR: -100, dau: N.dau + 4, cuoi: 1, mayL: 0.8, mayR: 0.3, duration: 0.45, ease: 'power2.out' }, 1.1);
    this._khep(t, 0.45, 1.9);
    return t;
  }

  /** Hoodie style: dono haath hoodie ke kinare pakad kar chest bahar, confident pose. */
  hoodieStyle(hold = 1.6) {
    const t = this.tl(), s = this.s, N = this.NGHI;
    this._faceFront(t);
    this._ovPose(t, { L: [34, -118], R: [34, -118] }, { dauY: -4, vai: N.vai - 3, tho: 1, cuoi: 0.9, mayL: 0.75, mayR: 0.75 });
    t.set(s, { tayL: 'nam', tayR: 'nam' }, 0.05);
    t.to(s, { ovBatL: 48, ovBatR: 48, dau: N.dau + 5, duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 0.55);
    this._khep(t, 0.45, 0.6 + hold);
    return t;
  }
}, {
  lists: { DONG_TAC: ['wearSunglasses', 'propose', 'removeSunglasses', 'micSing', 'cricketShot', 'capTip', 'headphonesGroove', 'roseOffer', 'hairStyle', 'hoodieStyle'] },
  keep: ['sun'],
});
