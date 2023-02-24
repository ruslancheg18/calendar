import { ALL_EVENTS_FILTER, COLORS, EMPTY_EVENT, MONTHS } from 'data';
import { EventGroups, EventModel, EventsGroupByMonthNumber, EventType, EventTypeExtended } from 'models/eventModel';

export function getDateString(startDate: string | null, expiredDate: string): string {
    const sDate = startDate ? parseDate(startDate) : null;
    const eDate = parseDate(expiredDate);

    if (!sDate) {
        return eDate.localeString;
    }

    if (sDate.month !== eDate.month) {
        return `${sDate.localeString} - ${eDate.localeString}`;
    }

    return `${sDate.day} - ${eDate.localeString}`;
}

function parseDate(dataString: string): { localeString: string; month: number; day: number } {
    const date = new Date(dataString);

    return {
        day: date.getDate(),
        month: date.getMonth(),
        localeString: date.toLocaleDateString('ru-RU', {
            month: 'long',
            day: 'numeric',
        }),
    };
}

export function setVisibilityForEvents(data: EventGroups, activeFilterName: EventType['name']): EventGroups {
    return data.map(({ month, items }) => {
        return {
            month,
            items: items.map(item => {
                return {
                    ...item,
                    isShown:
                        activeFilterName === ALL_EVENTS_FILTER.name ||
                        (!item.itemIsExpired && item.type === activeFilterName) ||
                        (item.type === '' && activeFilterName === EMPTY_EVENT.name),
                };
            }),
        };
    });
}

export function extendEventTypes(data: EventType[]) {
    return data.map(
        (item: EventType, index: number): EventTypeExtended => ({
            ...item,
            isActive: false,
            color: COLORS[index],
        }),
    );
}

export function buildEventsData(items: EventModel[], filters: EventTypeExtended[]): EventGroups {
    const today = new Date();
    today.setHours(0, 0, 0);

    const itemsGroupByIndex = items.reduce(
        (acc: EventsGroupByMonthNumber, obj: EventModel): EventsGroupByMonthNumber => {
            const key = new Date(obj.expiredDate).getMonth();
            const group = acc[key] ?? [];

            return { ...acc, [key]: [...group, obj] };
        },
        {} as EventsGroupByMonthNumber,
    );

    return Object.keys(itemsGroupByIndex)
        .filter((key: any) => key >= today.getMonth())
        .map((key: any) => ({
            month: MONTHS[key],
            items: itemsGroupByIndex[key].map(item => {
                const itemIsExpired = today > new Date(item.expiredDate);
                const color = getColorForEvent(filters, item.type);
                const isShown = true;

                return { ...item, itemIsExpired, color, isShown };
            }),
        }));
}

export function getColorForEvent(filters: EventTypeExtended[], eventType: EventModel['type']) {
    const filterItem = filters.find((element: EventTypeExtended) => element.name === eventType);

    return filterItem?.color || EMPTY_EVENT.color;
}
