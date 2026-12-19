import { useEffect, useState } from 'react';

import { fetchEvents } from '../api/events';
import type { EventsResponse } from 'models/eventModel';

export function useEvents(year: number) {
    const [events, setEvents] = useState<EventsResponse | null>(null);

    useEffect(() => {
        const controller = new AbortController();
        const { signal } = controller;
        setEvents(null);
        fetchEvents(year, signal)
            .then(data => {
                if (!signal.aborted) setEvents(data);
            })
            .catch(error => {
                if (!signal.aborted) console.error(`Не удалось загрузить мероприятия за ${year} год`, error);
            });
        return () => controller.abort();
    }, [year]);

    return events;
}
