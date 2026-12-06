// Larry sunglasses wear variant: glasses start in hand, not on face.
export default {
  id: 'karryprop1w',
  base: 'karryprop1',
  define: (base) => ({
    ...base,
    name: 'Larry',
    nghi: { ...(base.nghi || {}), sun: 0 },
  }),
};
