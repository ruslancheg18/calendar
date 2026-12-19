import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import test from 'node:test';

import { createEventsHandler } from '../api/events.ts';
import { fetchEvents } from '../src/api/events.ts';

const event = { title: 'Выезд', expiredDate: '2026-06-22', type: 'trip' };
const type = { id: 'trip', name: 'Выезды' };

async function setup(t) {
    const source = { items: [event], filterData: [type] };
    const server = createServer(createEventsHandler('test'));
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    t.after(() => server.close());

    const origin = 'http://127.0.0.1:' + server.address().port;
    const request = globalThis.fetch;
    t.mock.method(globalThis, 'fetch', (url, options) => {
        if (url.startsWith('/api/events?')) return request(origin + url, options);
        assert.equal(url, 'https://script.google.com/macros/s/test/exec?year=2026');
        return Response.json(source);
    });
    return source;
}

test('An unchanged version returns only the hash and the client keeps its snapshot', async t => {
    const source = await setup(t);
    const data = await fetchEvents(2026);
    assert.match(data.version, /^[0-9a-f]{64}$/);
    assert.deepEqual(data, { ...source, version: data.version });

    const response = await fetch('/api/events?year=2026&version=' + data.version);
    assert.deepEqual(await response.json(), { version: data.version });
    assert.equal(await fetchEvents(2026, data.version), null);
});

test('Edits, changes to filters and removal of all events change the version', async t => {
    const source = await setup(t);
    const first = await fetchEvents(2026);
    source.items = [{ ...event, title: 'Фестиваль' }];
    const edited = await fetchEvents(2026, first.version);
    assert.equal(edited.items[0].title, 'Фестиваль');
    source.filterData = [{ ...type, name: 'Поездки' }];
    const renamed = await fetchEvents(2026, edited.version);
    assert.equal(renamed.filterData[0].name, 'Поездки');
    source.items = [];
    const empty = await fetchEvents(2026, renamed.version);
    assert.deepEqual(empty.items, []);
});

test('Invalid years and malformed responses cannot replace a valid schedule', async t => {
    const source = await setup(t);
    await assert.rejects(fetchEvents(123), /HTTP 400/);
    source.items = null;
    await assert.rejects(fetchEvents(2026), /HTTP 502/);
    source.items = [{ expiredDate: 'invalid' }];
    await assert.rejects(fetchEvents(2026), /Некорректный ответ/);
});
