// Karry beauty preview 1: Chibi cartoon style
// Reference look — long brown hair, pink headband with bow, pink jacket,
// white shirt, blue cargo pants, pink/white sneakers, clasped hands.
export default {
  id: 'karryh11',
  base: 'karry',
  define: (base, kit) => ({
    ...base,
    name: 'Karry',
    hair: kit.hair.bob(),
    faceShape: { halfWidth: 50, crownHeight: 56, chinLength: 54, widestY: -2, foreheadSquareness: 0.02, jawSquareness: 0.0, foreheadWidth: 1.0, chinWidth: 0.95 },
    cheekRadius: 6,
    browY: -11,
    earX: 44,
    noseOffsetY: 4,
    colors: {
      ...base.colors,
      // Hair (Dark brown with shine)
      hair: '#3b2313',
      hairHighlight: '#5a361e',
      hairShine: '#7a4e34',

      // Face & Skin (Warm and cute)
      skin: '#f1c3a0',
      skinShadow: '#e8b08c',
      blush: '#f6869d',
      eyeColor: '#3b2313',
      mouthColor: '#8a1c2b',

      // Outfit
      jacket: '#f02486',       // Bright pink jacket
      jacketShadow: '#c9186b', // Darker pink folds
      shirt: '#ffffff',        // White undershirt

      // Pants (Blue cargo with cuffs)
      trousers: '#3179bc',
      trousersShadow: '#215a91',

      // Shoes (Pink and white sneakers)
      shoeWhite: '#ffffff',
      shoePink: '#f02486',

      lineStroke: '#1a1a1a', // Darker, thicker cartoon outlines
      accent: '#f02486',
    },

    // 1. Face Overlays (Blush, eyes, mouth)
    faceOverlays: () => `
      <!-- Blush -->
      <ellipse cx="-18" cy="8" rx="7" ry="4" fill="#f6869d" opacity="0.6"/>
      <ellipse cx="18" cy="8" rx="7" ry="4" fill="#f6869d" opacity="0.6"/>

      <!-- Big Shiny Eyes -->
      <ellipse cx="-12" cy="-2" rx="6" ry="8" fill="#ffffff"/>
      <ellipse cx="12" cy="-2" rx="6" ry="8" fill="#ffffff"/>
      <ellipse cx="-12" cy="-2" rx="5" ry="7" fill="#3b2313"/>
      <ellipse cx="12" cy="-2" rx="5" ry="7" fill="#3b2313"/>
      <!-- Eye Highlights -->
      <circle cx="-14" cy="-5" r="2" fill="#ffffff"/>
      <circle cx="10" cy="-5" r="2" fill="#ffffff"/>

      <!-- Happy Open Mouth -->
      <path d="M -6 12 Q 0 20 6 12 Z" fill="#8a1c2b"/>
      <path d="M -4 13 Q 0 17 4 13 Z" fill="#f02486" opacity="0.8"/> <!-- Tongue -->
    `,

    // 2. Clothing Extras (Jacket details, White shirt)
    bodyExtras: () => `
      <!-- White undershirt -->
      <rect x="-10" y="15" width="20" height="25" fill="#ffffff" />
      <!-- Pink jacket collar/folds -->
      <path d="M -10 15 L -18 25 L -10 40 Z" fill="#f02486" />
      <path d="M 10 15 L 18 25 L 10 40 Z" fill="#f02486" />
      <!-- Gold belt -->
      <rect x="-16" y="38" width="32" height="5" rx="2" fill="#f2b33d" stroke="#1a1a1a" stroke-width="1"/>
      <circle cx="0" cy="40.5" r="3" fill="#f02486" stroke="#1a1a1a" stroke-width="1"/>
      <!-- Flared skirt hem -->
      <path d="M -18 58 L 18 58 L 24 72 L -24 72 Z" fill="#f02486" stroke="#1a1a1a" stroke-width="1.4"/>
    `,

    // 3. No headband
    faceExtras: () => `<circle cx="-15" cy="-35" r="6.5" fill="#3b2313" stroke="#1a1a1a" stroke-width="1.4"/><circle cx="15" cy="-35" r="6.5" fill="#3b2313" stroke="#1a1a1a" stroke-width="1.4"/><circle cx="-44" cy="12" r="2.8" fill="#c9186b" stroke="#c9186b" stroke-width="1.6"/><circle cx="-44" cy="14.8" r="1" fill="#f2b33d"/><circle cx="44" cy="12" r="2.8" fill="#c9186b" stroke="#c9186b" stroke-width="1.6"/><circle cx="44" cy="14.8" r="1" fill="#f2b33d"/>`,

    // 4. The Pose (Clasped hands in front of chest)
    restPose: {
      ...base.restPose,
      upperArmL: 45,  // Raise arms forward
      upperArmR: 45,
      forearmL: -110, // Bend elbows so hands meet in the middle
      forearmR: -110,
      handL: 'nam',   // Clasped hands
      handR: 'nam',
      smile: 1.0,     // Wide smile
      mouthOpen: 0.8, // Open mouth like the picture
      headTilt: -2,   // Slight cute tilt
    },
  }),
};
