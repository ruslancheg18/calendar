import { ALL_EVENTS_FILTER, EMPTY_EVENT } from 'data';
import { EventGroups, EventType } from 'models/eventModel';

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
