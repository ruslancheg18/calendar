import { eventDate } from './dates';
import { ALL_EVENTS_FILTER, COLORS, EMPTY_EVENT, MONTHS } from 'data';
import type {
    EventGroups,
    EventModel,
    EventModelExtended,
    EventType,
    EventTypeExtended,
} from 'models/eventModel';

function getIsShown(
    type: EventModelExtended['type'],
    isExpired: EventModelExtended['isExpired'],
    activeFilterId: EventType['id'],
    isShownFinishedEvents: boolean,
): EventModelExtended['isShown'] {
    const allIsShown = activeFilterId === ALL_EVENTS_FILTER.id;
    const isEmpty = type === '' && activeFilterId === EMPTY_EVENT.id;
    const doesMatchTypes = allIsShown || type === activeFilterId || isEmpty;

    return isExpired && !isShownFinishedEvents ? false : doesMatchTypes;
}

export function setVisibilityForEvents(
    data: EventGroups,
    activeFilterId: EventType['id'],
    isShownFinishedEvents: boolean,
): EventGroups {
    return data.map(({ month, items }) => {
        return {
            month,
            items: items.map(item => {
                const { type, isExpired } = item;

                return {
                    ...item,
                    isShown: getIsShown(type, isExpired, activeFilterId, isShownFinishedEvents),
                };
            }),
        };
    });
}

export function extendEventTypes(types: EventType[]): EventTypeExtended[] {
    return types.map((type, index) => ({ ...type, color: COLORS[index] ?? EMPTY_EVENT.color }));
}

export function buildEventsData(
    items: EventModel[],
    filters: EventTypeExtended[],
    activeFilterId: string,
    showFinished: boolean,
): EventGroups {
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
            isShown: getIsShown(item.type, isExpired, activeFilterId, showFinished),
        });
    }

    return months.filter(group => group.items.length > 0);
}
