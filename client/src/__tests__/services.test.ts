// Unit tests for the fetch-based service layer, with global fetch mocked
// (the real API/Firestore is not reachable in this environment).
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fetchAllDrivers, createDriver, deleteDriverById } from '../services/drivers';
import { fetchLoadById, updateLoadById } from '../services/loads';

const fetchMock = vi.fn();
vi.stubGlobal('fetch', fetchMock);

function jsonRes(body: unknown, ok = true) {
    return { ok, json: async () => body };
}

beforeEach(() => fetchMock.mockReset());

describe('drivers service', () => {
    it('fetchAllDrivers GETs /api/drivers and returns the list', async () => {
        const drivers = [{ id: 'driver-1', fullName: 'Doctor Evil', status: 'available' }];
        fetchMock.mockResolvedValueOnce(jsonRes(drivers));
        await expect(fetchAllDrivers()).resolves.toEqual(drivers);
        expect(fetchMock).toHaveBeenCalledWith('/api/drivers');
    });

    it('createDriver POSTs JSON body', async () => {
        const data = { fullName: 'Austin Powers', status: 'en route' };
        fetchMock.mockResolvedValueOnce(jsonRes({ id: 'driver-2', ...data }));
        const created = await createDriver(data);
        expect(created.id).toBe('driver-2');
        expect(fetchMock).toHaveBeenCalledWith('/api/drivers', expect.objectContaining({
            method: 'POST',
            body: JSON.stringify(data),
        }));
    });

    it('deleteDriverById throws on non-ok response', async () => {
        fetchMock.mockResolvedValueOnce(jsonRes(null, false));
        await expect(deleteDriverById('driver-9')).rejects.toThrow('Failed to delete driver driver-9');
    });
});

describe('loads service', () => {
    it('fetchLoadById GETs /api/loads/:id', async () => {
        const load = { id: 'load-1', status: 'delivered' };
        fetchMock.mockResolvedValueOnce(jsonRes(load));
        await expect(fetchLoadById('load-1')).resolves.toEqual(load);
        expect(fetchMock).toHaveBeenCalledWith('/api/loads/load-1');
    });

    it('updateLoadById PUTs partial data', async () => {
        fetchMock.mockResolvedValueOnce(jsonRes({ id: 'load-1', status: 'in transit' }));
        await updateLoadById('load-1', { status: 'in transit' });
        expect(fetchMock).toHaveBeenCalledWith('/api/loads/load-1', expect.objectContaining({ method: 'PUT' }));
    });
});
