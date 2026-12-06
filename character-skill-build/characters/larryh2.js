// Larry hairstyle option 2: side part (temporary preview variant).
export default {
  id: 'larryh2',
  base: 'larry',
  define: (base, kit) => ({
    ...base,
    name: 'Larry',
    hair: kit.hair.sidePart(),
  }),
};
