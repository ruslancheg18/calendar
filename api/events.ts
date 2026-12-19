import { createHash } from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { env } from 'node:process';

import type { EventsResponse } from '../src/models/eventModel';

export function createEventsHandler(key: string | undefined) {
    return async (req: IncomingMessage, res: ServerResponse) => {
        const params = new URL(req.url ?? '/', 'http://localhost').searchParams;
        const year = params.get('year');

        res.setHeader('Cache-Control', 'no-store');
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        if (req.method !== 'GET') {
            res.setHeader('Allow', 'GET');
            res.writeHead(405).end();
            return;
        }
        if (!year || !/^[1-9]\d{3}$/.test(year)) {
            res.writeHead(400).end(JSON.stringify({ error: 'Некорректный год' }));
            return;
        }
        if (!key) {
            res.writeHead(500).end(JSON.stringify({ error: 'Источник данных не настроен' }));
            return;
        }

        try {
            const url = `https://script.google.com/macros/s/${encodeURIComponent(key)}/exec?year=${year}`;
            const response = await fetch(url, { signal: AbortSignal.timeout(12000), cache: 'no-store' });
            if (!response.ok) throw new Error('Ошибка источника');

            const { items, filterData }: EventsResponse = await response.json();
            if (!Array.isArray(items) || !Array.isArray(filterData)) throw new Error('Некорректные данные');

            const version = createHash('sha256').update(JSON.stringify({ items, filterData })).digest('hex');
            const unchanged = params.get('version') === version;
            res.end(JSON.stringify(unchanged ? { version } : { version, items, filterData }));
        } catch {
            res.writeHead(502).end(JSON.stringify({ error: 'Не удалось получить расписание' }));
        }
    };
}

export default createEventsHandler(env.VITE_EXCEL_APP_KEY || env.EXCEL_APP_KEY);
