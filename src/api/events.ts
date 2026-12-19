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
    deploymentId = import.meta.env?.VITE_EXCEL_APP_KEY,
): Promise<Schedule | null> {
    if (!deploymentId || !/^[a-zA-Z0-9_-]+$/.test(deploymentId)) throw new Error('Проверьте VITE_EXCEL_APP_KEY');
    if (!Number.isInteger(year) || year < 1000 || year > 9999) throw new Error('Некорректный год');
    const params = new URLSearchParams({ year: String(year) });
    if (version) params.set('version', version);

    const url = `https://script.google.com/macros/s/${deploymentId}/exec?${params}`;
    const response = await fetch(url, { signal, cache: 'no-store', credentials: 'omit' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    if (data?.error) throw new Error('Не удалось получить расписание');
    if (version && data?.version === version) return null;
    if (!isSchedule(data)) throw new Error('Некорректный ответ календаря');
    return data;
}
