// Larry hairstyle option 4: tufts (temporary preview variant).
export default {
  id: 'larryh4',
  base: 'larry',
  define: (base, kit) => ({
    ...base,
    name: 'Larry',
    hair: kit.hair.tufts(),
  }),
};
