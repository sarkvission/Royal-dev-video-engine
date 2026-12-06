// Larry hairstyle option 10: bald (temporary preview variant).
export default {
  id: 'larryh9',
  base: 'larry',
  define: (base, kit) => ({
    ...base,
    name: 'Larry',
    hair: kit.hair.bald(),
  }),
};
