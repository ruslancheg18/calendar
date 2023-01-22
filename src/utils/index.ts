export function parseDate(dateString: string): string | null {
    if (!dateString) {
        return null;
    }

    const date = new Date(dateString);
    let day: string | number = date.getDate();
    let month: string | number = date.getMonth() + 1;

    day = day < 10 ? `0${day}` : day;
    month = month < 10 ? `0${month}` : month;

    return `${day}.${month}`;
}
