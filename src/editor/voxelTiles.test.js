import { describe, expect, it, vi } from 'vitest';
import { fetchTile } from './api';
import { createTileLayer } from './voxelTiles';

vi.mock('./api', () => ({ fetchTile: vi.fn(async () => null) }));

const manifest = (id, n) => ({
  id, south: 0, west: 0, tile_lat: 1, tile_lng: 1, rows: n, cols: n,
  tiles: Array.from({ length: n * n }, (_, i) => [Math.floor(i / n), i % n]),
});
const mapAt = (zoom, size) => ({
  getZoom: () => zoom,
  getBounds: () => ({ getSouth: () => 0.1, getWest: () => 0.1, getNorth: () => size - 0.1, getEast: () => size - 0.1 }),
});

describe('createTileLayer', () => {
  const manifests = { coarse: manifest('mum', 10), fine: manifest('mum5', 10) };

  it('names the open book when too far out', async () => {
    const onHint = vi.fn();
    await createTileLayer(mapAt(10, 10), { token: 't', manifests, label: 'Worli', onHint }).refresh();
    expect(onHint).toHaveBeenLastCalledWith('Zoom in to see the Worli voxel map.');
    expect(fetchTile).not.toHaveBeenCalled();
  });

  it("asks for tiles under the manifest's own level id", async () => {
    await createTileLayer(mapAt(13, 1), { token: 't', manifests, label: 'Worli' }).refresh();
    expect(fetchTile).toHaveBeenLastCalledWith('t', 'mum', 'r0c0');
    await createTileLayer(mapAt(16, 1), { token: 't', manifests, label: 'Worli' }).refresh();
    expect(fetchTile).toHaveBeenLastCalledWith('t', 'mum5', 'r0c0');
  });
});
