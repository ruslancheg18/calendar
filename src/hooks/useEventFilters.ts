import { useMemo, useState } from 'react';

import { useShownFinishedEvents } from './useShownFinishedEvents';
import { ALL_EVENTS_FILTER, EMPTY_EVENT } from 'data';
import type { EventsResponse } from 'models/eventModel';
import { buildEventsData, extendEventTypes, filterEvents } from 'utils';

export function useEventFilters(events: EventsResponse | null) {
    const [activeEventType, setActiveEventType] = useState(ALL_EVENTS_FILTER.id);
    const { isShownFinishedEvents, setIsShownFinishedEvents } = useShownFinishedEvents();

    const { months, filterData } = useMemo(() => {
        const filters = extendEventTypes(events?.filterData ?? []);
        return {
            months: buildEventsData(events?.items ?? [], filters),
            filterData: [ALL_EVENTS_FILTER, ...filters, EMPTY_EVENT],
        };
    }, [events]);

    const groups = useMemo(
        () => filterEvents(months, activeEventType, isShownFinishedEvents),
        [months, activeEventType, isShownFinishedEvents],
    );

    return {
        groups,
        settings: {
            activeEventType,
            filterData,
            isShownFinishedEvents,
            onSelectTypeOfEvent: setActiveEventType,
            onChange: setIsShownFinishedEvents,
        },
    };
}
