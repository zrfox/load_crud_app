// The demo build's browser-only /api must answer like the Express server,
// or the hosted demo behaves differently from the real app.

import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import seed from '../../../server/src/seeds/seed-data.json';

let resetDemoData: () => void;

beforeAll(async () => {
    localStorage.clear();
    ({ resetDemoData } = await import('../demo/mockApi'));
});

beforeEach(() => resetDemoData());

const send = (path: string, method = 'GET', body?: object) =>
    fetch(path, { method, headers: { 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });

describe('demo mock API', () => {
    it('starts from the seed data', async () => {
        const res = await send('/api/drivers');
        expect(res.status).toBe(200);
        const drivers = await res.json();
        expect(drivers.map((d: { id: string }) => d.id)).toEqual(Object.keys(seed.collections.drivers));
        expect(drivers[0]).toEqual({ id: 'driver-1', ...seed.collections.drivers['driver-1'] });
    });

    it('creates with a new id and createdAt, then reads it back', async () => {
        const res = await send('/api/trucks', 'POST', { make: 'Volvo', status: 'available' });
        expect(res.status).toBe(201);
        const created = await res.json();
        expect(created.id).toMatch(/^[A-Za-z0-9]{20}$/);
        expect(Date.parse(created.createdAt)).not.toBeNaN();
        expect(await (await send(`/api/trucks/${created.id}`)).json()).toEqual(created);
    });

    it('updates by merging fields and keeps the id out of the stored fields', async () => {
        const res = await send('/api/loads/load-1', 'PUT', { id: 'other', status: 'cancelled' });
        expect(res.status).toBe(200);
        const updated = await res.json();
        expect(updated).toMatchObject({ id: 'load-1', status: 'cancelled', origin: seed.collections.loads['load-1'].origin });
    });

    it('deletes with 204, then 404s', async () => {
        expect((await send('/api/products/product-1', 'DELETE')).status).toBe(204);
        expect((await send('/api/products/product-1')).status).toBe(404);
        expect((await send('/api/products/product-1', 'DELETE')).status).toBe(404);
    });

    it('fails an update of a missing record, like Firestore update()', async () => {
        expect((await send('/api/shippers/nope', 'PUT', { name: 'x' })).status).toBe(500);
    });

    it('keeps changes in localStorage and resets to the seed data', async () => {
        await send('/api/drivers/driver-1', 'DELETE');
        const saved = JSON.parse(localStorage.getItem('load-crud-demo-v1') ?? '{}');
        expect(Object.keys(saved.drivers)).not.toContain('driver-1');
        resetDemoData();
        expect((await send('/api/drivers/driver-1')).status).toBe(200);
    });
});
