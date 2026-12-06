// Larry hairstyle option 7: long (temporary preview variant).
export default {
  id: 'larryh6',
  base: 'larry',
  define: (base, kit) => ({
    ...base,
    name: 'Larry',
    hair: kit.hair.long(),
  }),
};
