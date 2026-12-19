export function getCalendarYear(search: string): number {
    const year = new URLSearchParams(search).get('year');
    return year && /^[1-9]\d{3}$/.test(year) ? Number(year) : new Date().getFullYear();
}

export function eventDate(value: string): Date {
    // Calendar dates without a time refer to local midnight.
    return new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? value + 'T00:00:00' : value);
}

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
    const date = eventDate(dataString);

    return {
        day: date.getDate(),
        month: date.getMonth(),
        localeString: date.toLocaleDateString('ru-RU', {
            month: 'long',
            day: 'numeric',
        }),
    };
}
