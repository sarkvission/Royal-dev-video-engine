// Larry hairstyle option 1: crop (temporary preview variant).
export default {
  id: 'larryh1',
  base: 'larry',
  define: (base, kit) => ({
    ...base,
    name: 'Larry',
    hair: kit.hair.crop(),
  }),
};
