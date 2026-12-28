// runtime/person/batch200.js — Larry 200-batch actions (Sarkvission IP, 2026-12-28).
// 41 genuine real-world actions. Character-agnostic: sirf base rig channels
// (ovPose arms, face, than/dau, seat/nhac/lift) — boy/girl koi bhi naya
// character same rig par bane to saare actions auto apply honge.
import { mix } from './shared.js';

export default (RigSVG) => mix(RigSVG, class {
  // Common genuine-action builder: pose me aao, asal motion repeat karo, rest par wapas.
  // arms: {L:[bat,cang],R:[bat,cang]} screen angles; face: extra channels;
  // hands: [tayL,tayR]; motion: [channel, delta] yoyo repeats; hold: seconds.
  _act200(arms, face = {}, hands = ['mo', 'mo'], motion = null, hold = 1.6) {
    const t = this.tl(), s = this.s, N = this.NGHI;
    this._faceFront(t);
    this._ovPose(t, arms, { cuoi: 0.8, mayL: 0.6, mayR: 0.6, ...face });
    t.set(s, { tayL: hands[0], tayR: hands[1] }, 0.05);
    if (motion) {
      const [ch, delta, reps = 3, dur = 0.28] = motion;
      let base = face[ch] !== undefined ? face[ch] : (N[ch] || 0);
      if (ch === 'ovBatL' || ch === 'ovBatR') base = arms[ch.slice(-1)][0];
      if (ch === 'ovCangL' || ch === 'ovCangR') base = arms[ch.slice(-1)][1];
      for (let n = 0; n < reps; n++) {
        t.to(s, { [ch]: base + delta, duration: dur, ease: 'sine.inOut' }, 0.5 + n * dur * 2);
        t.to(s, { [ch]: base, duration: dur, ease: 'sine.inOut' }, 0.5 + dur + n * dur * 2);
      }
    }
    this._khep(t, 0.45, 0.5 + hold);
    return t;
  }

  // ── Basic ──
  fistPump() { return this._act200({ R: [118, 55], L: [18, -40] }, { cuoi: 1, mieng: 0.4 }, ['nam', 'nam'], ['ovCangR', -38, 3, 0.2], 1.5); }
  armStretch() { return this._act200({ L: [152, 12], R: [152, 12] }, { dauY: -4, matY: 0.4, cuoi: 0.6 }, ['xoe', 'xoe'], ['than', 4, 2, 0.45], 1.8); }
  neckStretch() { return this._act200({ R: [96, 128], L: [14, -20] }, { dau: -11, dauY: 2, matY: 0.5, cuoi: 0.4 }, ['mo', 'xoe'], ['dau', -4, 2, 0.5], 1.9); }
  toeTouch() { return this._act200({ L: [6, 2], R: [6, 2] }, { dauY: 20, seat: 0.38, squat42e: 0.35, cuoi: 0.3, nhinY: 1 }, ['mo', 'mo'], ['dauY', 6, 2, 0.45], 1.8); }
  sideBend() { return this._act200({ L: [140, 20], R: [30, -30] }, { than: 9, dau: 7, cuoi: 0.6 }, ['xoe', 'mo'], ['than', 3.5, 2, 0.45], 1.8); }

  // ── Walk / Run (in place, genuine steps) ──
  tiptoeSteps() {
    const t = this.tl(), s = this.s;
    this._faceFront(t);
    this._ovPose(t, { L: [58, -35], R: [58, -35] }, { cuoi: 0.7, nhinY: 0.8, dauY: 5 });
    t.set(s, { tayL: 'xoe', tayR: 'xoe' }, 0.05);
    for (let n = 0; n < 4; n++) {
      const a = 0.45 + n * 0.42;
      t.to(s, { nhacL: n % 2 ? 0 : 0.5, nhacR: n % 2 ? 0.5 : 0, lift42d: 5, than: n % 2 ? 2.5 : -2.5, duration: 0.21, ease: 'sine.inOut' }, a);
      t.to(s, { lift42d: 2, duration: 0.21, ease: 'sine.inOut' }, a + 0.21);
    }
    this._khep(t, 0.45, 2.3, { nhacL: 0, nhacR: 0, lift42d: 0 });
    return t;
  }
  sneakSteps() {
    const t = this.tl(), s = this.s;
    this._faceFront(t);
    this._ovPose(t, { L: [36, -95], R: [36, -95] }, { seat: 0.28, dauY: 6, cuoi: 0.2, mayL: 0.35, mayR: 0.35, nhinX: 2 });
    t.set(s, { tayL: 'xoe', tayR: 'xoe' }, 0.05);
    for (let n = 0; n < 4; n++) {
      const a = 0.5 + n * 0.5;
      t.to(s, { nhacL: n % 2 ? 0 : 0.65, nhacR: n % 2 ? 0.65 : 0, than: n % 2 ? 3 : -3, duration: 0.25, ease: 'sine.inOut' }, a);
      t.to(s, { nhacL: 0, nhacR: 0, duration: 0.25, ease: 'sine.inOut' }, a + 0.25);
    }
    this._khep(t, 0.45, 2.6, { seat: 0, nhacL: 0, nhacR: 0 });
    return t;
  }
  jogInPlace() {
    const t = this.tl(), s = this.s;
    this._faceFront(t);
    this._ovPose(t, { L: [30, -105], R: [30, -105] }, { cuoi: 0.8, dauY: 2 });
    t.set(s, { tayL: 'nam', tayR: 'nam' }, 0.05);
    for (let n = 0; n < 6; n++) {
      const a = 0.4 + n * 0.34;
      t.to(s, { nhacL: n % 2 ? 0.15 : 0.75, nhacR: n % 2 ? 0.75 : 0.15, lift42d: 9, ovBatL: n % 2 ? 48 : 16, ovBatR: n % 2 ? 16 : 48, duration: 0.17, ease: 'sine.inOut' }, a);
      t.to(s, { lift42d: 2, duration: 0.17, ease: 'sine.inOut' }, a + 0.17);
    }
    this._khep(t, 0.45, 2.7, { nhacL: 0, nhacR: 0, lift42d: 0 });
    return t;
  }
  marchHighKnees() {
    const t = this.tl(), s = this.s;
    this._faceFront(t);
    this._ovPose(t, { L: [34, -80], R: [34, -80] }, { cuoi: 0.9, dauY: -2, tho: 1 });
    t.set(s, { tayL: 'nam', tayR: 'nam' }, 0.05);
    for (let n = 0; n < 4; n++) {
      const a = 0.45 + n * 0.52;
      t.to(s, { nhacL: n % 2 ? 0 : 0.95, nhacR: n % 2 ? 0.95 : 0, ovBatL: n % 2 ? 62 : 14, ovBatR: n % 2 ? 14 : 62, than: n % 2 ? 2 : -2, duration: 0.26, ease: 'power2.out' }, a);
      t.to(s, { nhacL: 0, nhacR: 0, duration: 0.26, ease: 'power2.in' }, a + 0.26);
    }
    this._khep(t, 0.45, 2.7, { nhacL: 0, nhacR: 0 });
    return t;
  }

  // ── Jump / Dance ──
  starJump() {
    const t = this.tl(), s = this.s;
    this._faceFront(t);
    t.to(s, { seat: 0.3, dauY: 5, cuoi: 0.9, duration: 0.3, ease: 'power2.inOut' }, 0);
    this._ovPose(t, { L: [10, -10], R: [10, -10] }, {}, 0);
    t.set(s, { tayL: 'xoe', tayR: 'xoe' }, 0.05);
    for (let n = 0; n < 2; n++) {
      const a = 0.35 + n * 0.85;
      t.to(s, { seat: 0, lift42d: 34, ovBatL: 138, ovBatR: 138, ovCangL: 8, ovCangR: 8, duiL: 16, duiR: 16, mieng: 0.55, cuoi: 1, duration: 0.28, ease: 'power2.out' }, a);
      t.to(s, { lift42d: 0, seat: 0.28, ovBatL: 24, ovBatR: 24, duiL: 0, duiR: 0, duration: 0.3, ease: 'power2.in' }, a + 0.42);
    }
    this._khep(t, 0.45, 2.3, { seat: 0, lift42d: 0, duiL: 0, duiR: 0 });
    return t;
  }
  spinPose() { return this._act200({ L: [96, -15], R: [96, -15] }, { cuoi: 1, mieng: 0.35, dau: 6 }, ['xoe', 'xoe'], ['than', -13, 2, 0.4], 1.7); }
  dabPose() { return this._act200({ L: [128, 42], R: [44, -148] }, { dau: 10, dauY: 7, cuoi: 0.9, matY: 0.3 }, ['xoe', 'xoe'], ['than', 3, 2, 0.3], 1.6); }
  hipSway() { return this._act200({ L: [52, -100], R: [52, -100] }, { cuoi: 0.95, dau: 5 }, ['mo', 'mo'], ['than', -9, 3, 0.32], 1.9); }
  clapDance() { return this._act200({ L: [22, -138], R: [22, -138] }, { cuoi: 1, mieng: 0.4 }, ['xoe', 'xoe'], ['seat', 0.14, 4, 0.22], 1.9); }
  shoulderShimmy() { return this._act200({ L: [46, -118], R: [46, -118] }, { cuoi: 1, dau: 4 }, ['nam', 'nam'], ['than', -6, 5, 0.16], 1.8); }

  // ── Talk / Present ──
  openPalmExplain() { return this._act200({ L: [38, -88], R: [38, -88] }, { mieng: 0.45, cuoi: 0.7, dauY: 2 }, ['xoe', 'xoe'], ['ovCangR', -18, 3, 0.3], 1.9); }
  pointBoth() { return this._act200({ L: [74, -12], R: [74, -12] }, { cuoi: 0.9, mieng: 0.3 }, ['mot', 'mot'], ['dau', -8, 2, 0.35], 1.6); }
  airQuotes() { return this._act200({ L: [42, 128], R: [42, 128] }, { cuoi: 0.75, mayL: 0.8, mayR: 0.8 }, ['hai', 'hai'], ['ovCangR', -22, 4, 0.16], 1.7); }
  handRaiseQuestion() { return this._act200({ R: [146, 10], L: [16, -30] }, { cuoi: 0.85, mayL: 0.85, mayR: 0.85, nhinY: -0.7 }, ['xoe', 'mo'], ['ovBatR', 7, 3, 0.22], 1.7); }
  ideaPoint() { return this._act200({ R: [58, 142], L: [20, -70] }, { cuoi: 1, mieng: 0.5, mayL: 0.95, mayR: 0.95, dauY: -4, nhinY: -0.8 }, ['mo', 'mot'], ['dauY', -3, 2, 0.3], 1.6); }

  // ── Emotion ──
  heartHandsBoth() { return this._act200({ L: [34, -152], R: [34, -152] }, { cuoi: 1, matY: 0.35, dau: 5, doMa: 0.5 }, ['xoe', 'xoe'], ['seat', 0.08, 3, 0.3], 1.8); }
  blowingKiss() {
    const t = this.tl(), s = this.s;
    this._faceFront(t);
    this._ovPose(t, { R: [26, -168], L: [18, -45] }, { cuoi: 0.9, chum: 0.8, mieng: 0.25, matY: 0.3, doMa: 0.45 });
    t.set(s, { tayR: 'xoe', tayL: 'mo' }, 0.05);
    t.to(s, { ovBatR: 66, ovCangR: -28, chum: 0.2, mieng: 0.4, dau: -5, duration: 0.45, ease: 'power2.out' }, 0.75);
    t.to(s, { ovCangR: -14, duration: 0.25, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 1.25);
    this._khep(t, 0.45, 1.9);
    return t;
  }
  gaspHands() { return this._act200({ L: [30, -162], R: [30, -162] }, { cuoi: -0.1, mieng: 0.8, chum: 0.6, mayL: 1, mayR: 1, dauY: -3 }, ['xoe', 'xoe'], ['than', -2.5, 2, 0.25], 1.6); }
  proudChest() { return this._act200({ L: [52, -100], R: [20, -128] }, { cuoi: 0.95, dauY: -5, tho: 1, mayL: 0.7, mayR: 0.7 }, ['mo', 'xoe'], ['dauY', -2.5, 2, 0.4], 1.7); }
  shyHands() { return this._act200({ L: [24, -122], R: [24, -122] }, { cuoi: 0.65, dauY: 9, dau: 6, doMa: 0.7, nhinY: 0.9 }, ['mo', 'mo'], ['than', -5, 3, 0.35], 1.9); }

  // ── Daily Life ──
  brushTeethSelf() { return this._act200({ R: [24, -166], L: [46, -100] }, { cuoi: 0.5, mieng: 0.45, mayL: 0.5, mayR: 0.5 }, ['mo', 'nam'], ['ovCangR', 16, 6, 0.13], 2.0); }
  washFace() { return this._act200({ L: [36, -168], R: [36, -168] }, { matY: 0.85, dauY: 8, cuoi: 0.3 }, ['xoe', 'xoe'], ['dau', -7, 4, 0.22], 2.0); }
  eatBite() {
    const t = this.tl(), s = this.s;
    this._faceFront(t);
    this._ovPose(t, { R: [30, -92], L: [24, -95] }, { cuoi: 0.7, nhinY: 0.7, dauY: 5 });
    t.set(s, { tayR: 'nam', tayL: 'xoe' }, 0.05);
    for (let n = 0; n < 2; n++) {
      const a = 0.55 + n * 0.95;
      t.to(s, { ovBatR: 22, ovCangR: -168, mieng: 0.65, duration: 0.32, ease: 'sine.inOut' }, a);
      t.to(s, { ovBatR: 30, ovCangR: -92, mieng: 0.18, chum: 0.35, duration: 0.35, ease: 'sine.inOut' }, a + 0.45);
      t.to(s, { mieng: 0.42, duration: 0.14, ease: 'sine.inOut', yoyo: true, repeat: 1 }, a + 0.62);
    }
    this._khep(t, 0.45, 2.7);
    return t;
  }
  bagSwing() { return this._act200({ R: [16, -28], L: [20, -55] }, { cuoi: 0.75, dau: 4 }, ['nam', 'mo'], ['ovBatR', 13, 3, 0.34], 2.0); }
  umbrellaHold() { return this._act200({ R: [52, -128], L: [18, -40] }, { cuoi: 0.6, nhinY: -0.9, dauY: -5, mayL: 0.7, mayR: 0.7 }, ['mo', 'nam'], ['than', 3, 2, 0.45], 1.8); }

  // ── Sports ──
  footballKick() {
    const t = this.tl(), s = this.s;
    this._faceFront(t);
    this._ovPose(t, { L: [62, -30], R: [62, -30] }, { cuoi: 0.8, dauY: 4, nhinY: 0.8 });
    t.set(s, { tayL: 'xoe', tayR: 'xoe' }, 0.05);
    t.to(s, { nhacR: 0.35, than: -4, duration: 0.35, ease: 'sine.inOut' }, 0.45);
    t.to(s, { nhacR: 1, duiR: -18, than: 5, dau: 6, mieng: 0.45, duration: 0.24, ease: 'power3.out' }, 0.85);
    t.to(s, { nhacR: 0, duiR: 0, than: 0, duration: 0.45, ease: 'sine.inOut' }, 1.25);
    this._khep(t, 0.45, 2.0, { nhacR: 0, duiR: 0 });
    return t;
  }
  boxingPunch() {
    const t = this.tl(), s = this.s;
    this._faceFront(t);
    this._ovPose(t, { L: [34, -142], R: [34, -142] }, { cuoi: 0.45, mayL: 0.3, mayR: 0.3, dauY: 3, seat: 0.12 });
    t.set(s, { tayL: 'nam', tayR: 'nam' }, 0.05);
    for (let n = 0; n < 4; n++) {
      const k = n % 2 ? 'L' : 'R', a = 0.5 + n * 0.42;
      t.to(s, { ['ovBat' + k]: 72, ['ovCang' + k]: -18, than: n % 2 ? -5 : 5, duration: 0.16, ease: 'power3.out' }, a);
      t.to(s, { ['ovBat' + k]: 34, ['ovCang' + k]: -142, than: 0, duration: 0.22, ease: 'power2.inOut' }, a + 0.18);
    }
    this._khep(t, 0.45, 2.5, { seat: 0 });
    return t;
  }
  karateChop() {
    const t = this.tl(), s = this.s;
    this._faceFront(t);
    this._ovPose(t, { R: [132, 30], L: [34, -110] }, { cuoi: 0.35, mayL: 0.25, mayR: 0.25, dauY: 2 });
    t.set(s, { tayR: 'xoe', tayL: 'nam' }, 0.05);
    t.to(s, { ovBatR: 58, ovCangR: -42, than: 6, dauY: 7, mieng: 0.6, duration: 0.2, ease: 'power3.in' }, 0.7);
    t.to(s, { ovBatR: 92, ovCangR: 0, than: 0, cuoi: 0.8, duration: 0.4, ease: 'sine.inOut' }, 1.05);
    this._khep(t, 0.45, 1.9);
    return t;
  }
  yogaTree() {
    const t = this.tl(), s = this.s;
    this._faceFront(t);
    this._ovPose(t, { L: [148, 18], R: [148, 18] }, { cuoi: 0.65, matY: 0.45, dauY: -3 });
    t.set(s, { tayL: 'xoe', tayR: 'xoe' }, 0.05);
    t.to(s, { nhacR: 0.72, duiR: 14, than: 2, duration: 0.55, ease: 'sine.inOut' }, 0.45);
    t.to(s, { than: -2.5, dau: -4, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 1.1);
    t.to(s, { nhacR: 0, duiR: 0, duration: 0.5, ease: 'sine.inOut' }, 2.15);
    this._khep(t, 0.45, 2.8, { nhacR: 0, duiR: 0 });
    return t;
  }
  squatExercise() { return this._act200({ L: [58, -22], R: [58, -22] }, { cuoi: 0.7, dauY: 3 }, ['xoe', 'xoe'], ['seat', 0.42, 3, 0.42], 2.6); }

  // ── Work / Study ──
  readBook() { return this._act200({ L: [26, -108], R: [26, -108] }, { dauY: 11, nhinY: 1, cuoi: 0.45, matY: 0.25 }, ['xoe', 'xoe'], ['dau', -6, 3, 0.4], 2.2); }
  presentationPointer() { return this._act200({ R: [82, -8], L: [24, -95] }, { mieng: 0.45, cuoi: 0.75, nhinX: 2 }, ['xoe', 'mot'], ['ovBatR', 9, 3, 0.3], 1.9); }

  // ── Social ──
  welcomeArms() { return this._act200({ L: [88, -18], R: [88, -18] }, { cuoi: 1, mieng: 0.4, dau: 4 }, ['xoe', 'xoe'], ['seat', 0.09, 3, 0.28], 1.8); }
  fistBumpForward() {
    const t = this.tl(), s = this.s;
    this._faceFront(t);
    this._ovPose(t, { R: [38, -118], L: [20, -50] }, { cuoi: 0.9, dau: -4 });
    t.set(s, { tayR: 'nam', tayL: 'mo' }, 0.05);
    t.to(s, { ovBatR: 76, ovCangR: -16, than: 4, duration: 0.28, ease: 'power2.out' }, 0.55);
    t.to(s, { ovCangR: -30, duration: 0.16, ease: 'power2.out', yoyo: true, repeat: 1 }, 0.9);
    this._khep(t, 0.45, 1.7);
    return t;
  }

  // ── Magic / Fantasy ──
  wandWave() { return this._act200({ R: [86, 62], L: [24, -70] }, { cuoi: 0.95, mayL: 0.85, mayR: 0.85, nhinY: -0.6 }, ['mo', 'nam'], ['ovCangR', -52, 4, 0.24], 2.0); }
  superheroPose() {
    const t = this.tl(), s = this.s;
    this._faceFront(t);
    this._ovPose(t, { R: [152, 8], L: [52, -100] }, { cuoi: 0.95, dauY: -6, tho: 1, nhinY: -0.8 });
    t.set(s, { tayR: 'nam', tayL: 'nam' }, 0.05);
    t.to(s, { lift42d: 16, seat: 0, duration: 0.4, ease: 'power2.out' }, 0.55);
    t.to(s, { lift42d: 10, duration: 0.45, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 1.0);
    t.to(s, { lift42d: 0, duration: 0.4, ease: 'power2.in' }, 1.95);
    this._khep(t, 0.45, 2.5, { lift42d: 0 });
    return t;
  }
}, {
  lists: { DONG_TAC: ['fistPump', 'armStretch', 'neckStretch', 'toeTouch', 'sideBend',
    'tiptoeSteps', 'sneakSteps', 'jogInPlace', 'marchHighKnees',
    'starJump', 'spinPose', 'dabPose', 'hipSway', 'clapDance', 'shoulderShimmy',
    'openPalmExplain', 'pointBoth', 'airQuotes', 'handRaiseQuestion', 'ideaPoint',
    'heartHandsBoth', 'blowingKiss', 'gaspHands', 'proudChest', 'shyHands',
    'brushTeethSelf', 'washFace', 'eatBite', 'bagSwing', 'umbrellaHold',
    'footballKick', 'boxingPunch', 'karateChop', 'yogaTree', 'squatExercise',
    'readBook', 'presentationPointer', 'welcomeArms', 'fistBumpForward',
    'wandWave', 'superheroPose'] },
});
