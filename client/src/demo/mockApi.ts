// Browser-only demo backend, for the hosted demo (`npm run build:demo`).
//
// Answers the same /api/<collection> calls the Express server does, with the
// same status codes, so the services and pages run unchanged. Data starts as
// the server's seed data and lives in this browser's localStorage, so every
// visitor gets their own copy and nothing reaches Firestore.
//
// Only loaded when VITE_DEMO is "true" (see main.tsx); the normal build does
// not include this file.

import seed from '../../../server/src/seeds/seed-data.json';

type Doc = Record<string, unknown>;
type Store = Record<string, Record<string, Doc>>;

const STORAGE_KEY = 'load-crud-demo-v1';
const COLLECTIONS = new Set(Object.keys(seed.collections));

function freshStore(): Store {
    return structuredClone(seed.collections) as Store;
}

function loadStore(): Store {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) return JSON.parse(saved) as Store;
    } catch {
        // storage blocked or corrupt: fall back to the seed data
    }
    return freshStore();
}

let store = loadStore();

function save() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
        // storage blocked (e.g. some private modes): changes last until reload
    }
}

/** Put the demo back to the seed data. */
export function resetDemoData() {
    store = freshStore();
    save();
}

// Firestore-style random ids, so new records look like the real thing.
function newId() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    return Array.from(crypto.getRandomValues(new Uint8Array(20)), b => chars[b % chars.length]).join('');
}

function json(body: unknown, status = 200) {
    return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

async function readBody(init?: RequestInit): Promise<Doc> {
    if (typeof init?.body !== 'string' || init.body === '') return {};
    return JSON.parse(init.body) as Doc;
}

async function handle(collection: string, id: string | undefined, method: string, init?: RequestInit): Promise<Response> {
    const docs = (store[collection] ??= {});

    if (id === undefined) {
        if (method === 'GET') return json(Object.entries(docs).map(([docId, doc]) => ({ id: docId, ...doc })));
        if (method === 'POST') {
            const data = await readBody(init);
            const docId = newId();
            docs[docId] = { ...data, createdAt: new Date().toISOString() };
            save();
            return json({ id: docId, ...docs[docId] }, 201);
        }
        return json({ error: 'Method not allowed' }, 405);
    }

    const doc = docs[id];
    if (method === 'GET') return doc ? json({ id, ...doc }) : json({ error: 'Not found' }, 404);
    if (method === 'PUT') {
        // Firestore's update() fails on a missing document; so does this.
        if (!doc) return json({ error: `Failed to update ${id}` }, 500);
        const data = await readBody(init);
        delete data.id; // the id is the key, never a field
        docs[id] = { ...doc, ...data };
        save();
        return json({ id, ...docs[id] });
    }
    if (method === 'DELETE') {
        if (!doc) return json({ error: `${id} cannot be found` }, 404);
        delete docs[id];
        save();
        return new Response(null, { status: 204 });
    }
    return json({ error: 'Method not allowed' }, 405);
}

const realFetch = window.fetch.bind(window);

window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = new URL(input instanceof Request ? input.url : String(input), window.location.origin);
    const match = url.origin === window.location.origin && url.pathname.match(/^\/api\/([^/]+)(?:\/([^/]+))?\/?$/);
    if (!match || !COLLECTIONS.has(match[1])) return realFetch(input, init);

    const method = (init?.method ?? (input instanceof Request ? input.method : 'GET')).toUpperCase();
    try {
        return await handle(match[1], match[2] && decodeURIComponent(match[2]), method, init);
    } catch {
        return json({ error: 'Demo request failed' }, 500);
    }
};
