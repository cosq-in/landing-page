import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchCandidates, fetchRegion, fetchTileManifest } from './api';
import { VIEWS, loadView } from './views';

vi.mock('./api', () => ({ fetchCandidates: vi.fn(), fetchRegion: vi.fn(), fetchTileManifest: vi.fn() }));

const REGION = { south: 20.34, west: 85.81, north: 20.37, east: 85.83, cols: 1, rows: 1 };
const BOXES = {
  blr: { south: 12.8, west: 77.45, north: 13.1, east: 77.8 },
  mum: { south: 18.89, west: 72.77, north: 19.275, east: 72.985 },
};
const ring = ({ south, west, north, east }) => [[west, north], [east, north], [east, south], [west, south]];

beforeEach(() => {
  vi.clearAllMocks();
  fetchCandidates.mockResolvedValue([{ name: 'Suggestion' }]);
  fetchRegion.mockResolvedValue(REGION);
  fetchTileManifest.mockImplementation(async (_, id) => ({ id, ...BOXES[id.replace('5', '')] }));
});

describe('loadView', () => {
  it('loads Worli on the Mumbai tiles but starts at its own bounds', async () => {
    const d = await loadView('tok', 'worli');
    expect(fetchTileManifest.mock.calls).toEqual([['tok', 'mum'], ['tok', 'mum5']]);
    expect(fetchCandidates).toHaveBeenCalledWith('tok', 'worli');
    expect(fetchRegion).not.toHaveBeenCalled();
    expect(d.voxel).toMatchObject({ kind: 'tiles', label: 'Worli', manifests: { coarse: { id: 'mum' }, fine: { id: 'mum5' } } });
    const box = { south: 18.985, west: 72.805, north: 19.03, east: 72.83 };
    expect(d.voxel.start).toEqual(box);
    expect(d.defaultBook).toEqual({ slug: 'worli', name: 'Worli', college_domain: '', ring: ring(box) });
  });

  it('still starts Bengaluru at its tile box', async () => {
    const d = await loadView('tok', 'bangalore');
    expect(fetchTileManifest.mock.calls).toEqual([['tok', 'blr'], ['tok', 'blr5']]);
    expect(d.voxel.label).toBe('Bengaluru');
    expect(d.voxel.start).toEqual(BOXES.blr);
    expect(d.defaultBook).toEqual({ slug: 'bangalore', name: 'Bengaluru', college_domain: '', ring: ring(BOXES.blr) });
  });

  it('still loads KIIT as one region', async () => {
    const d = await loadView('tok', 'kiit');
    expect(fetchRegion).toHaveBeenCalledWith('tok', 'kiit');
    expect(fetchTileManifest).not.toHaveBeenCalled();
    expect(d.view).toBe('kiit');
    expect(d.voxel).toMatchObject({ kind: 'region', region: REGION });
    expect(d.defaultBook).toEqual({ slug: 'kiit', name: 'KIIT Campus', college_domain: 'kiit.ac.in', ring: ring(REGION) });
  });

  it('passes a failed load on to the caller', async () => {
    fetchTileManifest.mockRejectedValue(new Error('no such level'));
    await expect(loadView('tok', 'worli')).rejects.toThrow('no such level');
  });
});

it('gives every view a label and well-ordered bounds', () => {
  for (const v of Object.values(VIEWS)) {
    const [s, w, n, e] = v.bounds;
    expect(v.label).toBeTruthy();
    expect(s < n && w < e).toBe(true);
  }
});
