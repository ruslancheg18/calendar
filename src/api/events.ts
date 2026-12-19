import type { EventsResponse } from 'models/eventModel';

const url = `https://script.google.com/macros/s/${import.meta.env.VITE_EXCEL_APP_KEY}/exec`;

export async function fetchEvents(year: number, signal: AbortSignal): Promise<EventsResponse> {
    const response = await fetch(`${url}?year=${year}`, { signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data: EventsResponse = await response.json();
    if (
        !Array.isArray(data?.items) ||
        !Array.isArray(data.filterData) ||
        !data.items.every(item => typeof item?.expiredDate === 'string') ||
        !data.filterData.every(type => type && type.id != null && type.name != null)
    ) {
        throw new Error('Некорректный ответ календаря');
    }
    return data;
}
