export type Index = {
    startDate: string;
    expiredDate: string;
    title: string;
    description: string;
    type: string;
};

export type EventsGroupByMonth = Record<number, Array<Index>>;

export type EventType = {
    type: string;
    name: string;
};

export type EventTypeWithColor = EventType & { color: string };
