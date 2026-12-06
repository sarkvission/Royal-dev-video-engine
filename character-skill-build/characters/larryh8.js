// Larry hairstyle option 9: bun (temporary preview variant).
export default {
  id: 'larryh8',
  base: 'larry',
  define: (base, kit) => ({
    ...base,
    name: 'Larry',
    hair: kit.hair.bun(),
  }),
};
