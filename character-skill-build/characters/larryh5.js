// Larry hairstyle option 6: bob (temporary preview variant).
export default {
  id: 'larryh5',
  base: 'larry',
  define: (base, kit) => ({
    ...base,
    name: 'Larry',
    hair: kit.hair.bob(),
  }),
};
