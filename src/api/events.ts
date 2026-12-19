import type { Schedule } from 'models/eventModel';

export function isSchedule(data: unknown): data is Schedule {
    if (!data || typeof data !== 'object') return false;
    const { items, filterData, version } = data as Partial<Schedule>;
    return (
        typeof version === 'string' &&
        version.length > 0 &&
        Array.isArray(items) &&
        Array.isArray(filterData) &&
        items.every(item => typeof item?.expiredDate === 'string' && Number.isFinite(Date.parse(item.expiredDate))) &&
        filterData.every(type => typeof type?.id === 'string' && typeof type.name === 'string')
    );
}

// A matching version needs no payload or write to IndexedDB.
export async function fetchEvents(
    year: number,
    version: string | undefined,
    signal: AbortSignal,
): Promise<Schedule | null> {
    const params = new URLSearchParams({ year: String(year) });
    if (version) params.set('version', version);

    const response = await fetch(`/api/events?${params}`, { signal, cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    if (version && data?.version === version) return null;
    if (!isSchedule(data)) throw new Error('Некорректный ответ календаря');
    return data;
}
