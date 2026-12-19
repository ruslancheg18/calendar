import { eventDate } from './dates';
import { ALL_EVENTS_FILTER, COLORS, EMPTY_EVENT, MONTHS } from 'data';
import type { EventGroups, EventModel, EventType, EventTypeExtended } from 'models/eventModel';

export function filterEvents(groups: EventGroups, activeType: string, showFinished: boolean): EventGroups {
    return groups
        .map(({ month, items }) => ({
            month,
            items: items.filter(
                ({ type, isExpired }) =>
                    (showFinished || !isExpired) &&
                    (activeType === ALL_EVENTS_FILTER.id || (type || EMPTY_EVENT.id) === activeType),
            ),
        }))
        .filter(group => group.items.length > 0);
}

export function extendEventTypes(types: EventType[]): EventTypeExtended[] {
    return types.map((type, index) => ({ ...type, color: COLORS[index] ?? EMPTY_EVENT.color }));
}

export function buildEventsData(items: EventModel[], filters: EventTypeExtended[]): EventGroups {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const colors = new Map(filters.map(filter => [filter.id, filter.color]));
    const months: EventGroups = MONTHS.map(month => ({ month, items: [] }));

    for (const item of items) {
        const end = eventDate(item.expiredDate);
        if (Number.isNaN(end.getTime())) continue;

        const isExpired = end < today;
        months[end.getMonth()].items.push({
            ...item,
            isExpired,
            color: colors.get(item.type) ?? EMPTY_EVENT.color,
        });
    }

    return months.filter(group => group.items.length > 0);
}
