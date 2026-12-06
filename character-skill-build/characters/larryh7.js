// Larry hairstyle option 8: ponytail (temporary preview variant).
export default {
  id: 'larryh7',
  base: 'larry',
  define: (base, kit) => ({
    ...base,
    name: 'Larry',
    hair: kit.hair.ponytail(),
  }),
};
