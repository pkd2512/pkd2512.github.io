import PilePreview, { prepare as preparePile } from './PilePreview.svelte';

// What a tile opens into, by the name a gallery gives as `detail`. A name that
// maps to nothing falls back to the wall's own zoom, which just enlarges the
// tile's image.
//   component  gets `item` (the tapped item), `aspect` (the shape of the tile it
//              replaces) and `prepared` (what `prepare` returned).
//   prepare    optional: async work to finish before the component opens.
// To add one: write the component and list it here.
/** @type {Record<string, { component: import('svelte').Component<any>, prepare?: (item: any) => Promise<any> } | undefined>} */
export default {
  image: undefined,
  pile: { component: PilePreview, prepare: preparePile },
};
