// Larry hairstyle option 3: curly (temporary preview variant).
export default {
  id: 'larryh3',
  base: 'larry',
  define: (base, kit) => ({
    ...base,
    name: 'Larry',
    hair: kit.hair.curly(),
  }),
};
