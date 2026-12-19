export type EventModel = {
    startDate: string | null;
    expiredDate: string;
    title: string;
    location: string;
    responsiblePerson: string;
    description: string;
    type: string;
};

export type EventModelExtended = EventModel & {
    isExpired: boolean;
    color: EventTypeExtended['color'];
};

export type EventGroupByMonth = { month: string; items: Array<EventModelExtended> };
export type EventGroups = Array<EventGroupByMonth>;

export type EventType = {
    id: string;
    name: string;
};

export type EventTypeExtended = EventType & { color: string };

export type EventsResponse = { items: EventModel[]; filterData: EventType[] };

export type Schedule = EventsResponse & { version: string };
