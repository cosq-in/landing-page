// The quest books the editor can open, and how each one loads. Adding a book means adding a row here
// (and to QUEST_VIEWS in src/admin/questsLogic.js).
import { fetchCandidates, fetchRegion, fetchTileManifest } from './api';

// bounds = [south, west, north, east]: used to tell which book a phone's location belongs to.
// map = the voxel map under the book: one baked region, or tiles at two levels of detail.
// startAtBounds: the map covers far more than the book, so the first view and the starting ring use `bounds`, not the map's box.
export const VIEWS = {
  kiit: { label: 'KIIT', bounds: [20.335, 85.8, 20.375, 85.835], map: { kind: 'region' }, book: { name: 'KIIT Campus', college_domain: 'kiit.ac.in' } },
  bangalore: { label: 'Bengaluru', bounds: [12.75, 77.4, 13.2, 77.85], map: { kind: 'tiles', coarse: 'blr', fine: 'blr5' }, book: { name: 'Bengaluru', college_domain: '' } },
  worli: { label: 'Worli', bounds: [18.985, 72.805, 19.030, 72.830], map: { kind: 'tiles', coarse: 'mum', fine: 'mum5' }, startAtBounds: true, book: { name: 'Worli', college_domain: '' } },
};

const boxRing = ({ west, east, south, north }) => [[west, north], [east, north], [east, south], [west, south]];
const boundsBox = ([south, west, north, east]) => ({ south, west, north, east });
const boxOf = ({ south, west, north, east }) => ({ south, west, north, east });

const MAP_LOADERS = {
  async region(token, view) {
    const region = await fetchRegion(token, view);
    return { voxel: { kind: 'region', region }, box: boxOf(region) };
  },
  async tiles(token, view, { coarse: coarseId, fine: fineId }) {
    const [coarse, fine] = await Promise.all([fetchTileManifest(token, coarseId), fetchTileManifest(token, fineId)]);
    return { voxel: { kind: 'tiles', label: VIEWS[view].label, manifests: { coarse, fine } }, box: boxOf(coarse) };
  },
};

/**
 * What a view needs besides its shared draft: the map it sits on (voxel.start = the box to show first), suggestions to
 * review, and a starting book (only used until the server's own book has loaded).
 */
export async function loadView(token, view) {
  const { bounds, map, startAtBounds, book } = VIEWS[view];
  const [{ voxel, box }, candidates] = await Promise.all([MAP_LOADERS[map.kind](token, view, map), fetchCandidates(token, view)]);
  const start = startAtBounds ? boundsBox(bounds) : box;
  return { view, candidates, voxel: { ...voxel, start }, defaultBook: { slug: view, ...book, ring: boxRing(start) } };
}
