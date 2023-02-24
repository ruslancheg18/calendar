export type EventModel = {
    startDate: string;
    expiredDate: string;
    title: string;
    location: string;
    responsiblePerson: string;
    description: string;
    type: string;
};

export type EventModelExtended = EventModel & {
    itemIsExpired: boolean;
    color: EventTypeWithColor['color'];
    isShown: boolean;
};

export type EventsGroupByMonthNumber = Record<number, Array<EventModel>>;
export type EventGroupByMonth = { month: string; items: Array<EventModelExtended> };
export type EventGroups = Array<EventGroupByMonth>;

export type EventType = {
    id: string;
    name: string;
};

export type EventTypeWithColor = EventType & { color: string; isActive: boolean };
