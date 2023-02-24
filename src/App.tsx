import './index.css';
import { useCallback, useEffect, useState } from 'react';

import EventsGroup from 'components/EventsGroup';
import Filter from 'components/Filter';
import { ALL_EVENTS_FILTER, COLORS, EMPTY_EVENT, MONTHS } from 'data';
import { EventModel, EventType, EventsGroupByMonthNumber, EventTypeWithColor, EventGroups } from 'models/eventModel';
import { setVisibilityForEvents } from 'utils';

const dataURL =
    'https://script.google.com/macros/s/AKfycbytBqW5CwmuDEoeHR9Rm86eFd8AQBnWRxzfRhsL0MVyDycb5_uXV8-daxsT8QoNkzgx/exec';
const today = new Date();
today.setHours(0, 0, 0);

function App() {
    const [data, setData] = useState<EventGroups>([]);
    const [filterData, setFilterData] = useState<Array<EventTypeWithColor>>([]);

    const getData = useCallback(async () => {
        try {
            const response = await fetch(dataURL);
            const { items, filterData }: { items: Array<EventModel>; filterData: Array<EventType> } =
                await response.json();
            const object = items.reduce((acc: EventsGroupByMonthNumber, obj: EventModel): EventsGroupByMonthNumber => {
                const key = new Date(obj.expiredDate).getMonth();
                const group = acc[key] ?? [];

                return { ...acc, [key]: [...group, obj] };
            }, {} as EventsGroupByMonthNumber);

            const filters = filterData.map(
                (item: EventType, index: number): EventTypeWithColor => ({
                    ...item,
                    isActive: false,
                    color: COLORS[index],
                }),
            );

            const data: EventGroups = Object.keys(object)
                .filter((key: any) => key >= today.getMonth())
                .map((key: any) => ({
                    month: MONTHS[key],
                    items: object[key].map(item => {
                        const itemIsExpired = today > new Date(item.expiredDate);
                        const filterItem = filters.find((element: EventTypeWithColor) => element.name === item.type);
                        const color = filterItem?.color || EMPTY_EVENT.color;
                        const isShown = true;

                        return { ...item, itemIsExpired, color, isShown };
                    }),
                }));

            setData(data);
            setFilterData([ALL_EVENTS_FILTER, ...filters, EMPTY_EVENT]);
        } catch (e) {
            console.log(e);
        }
    }, [setData, setFilterData]);

    useEffect(() => {
        void getData();
    }, [getData]);

    if (data.length === 0) {
        return null;
    }

    return (
        <div className="container mx-auto max-w-6xl">
            <h1
                className="text-3xl sm:text-6xl font-black pb-[32px] sm:pb-[48px]"
                dangerouslySetInnerHTML={{
                    __html: 'Календарь мероприятий <abbr>КИР</abbr> «Медвежий двор» на&nbsp;2023&nbsp;год',
                }}
            />
            {data.length > 0 && filterData.length > 0 && (
                <>
                    <Filter
                        filterData={filterData}
                        onClick={name => {
                            setFilterData(prevData => {
                                return prevData.map(item => ({ ...item, isActive: item.name === name }));
                            });
                            setData(value => setVisibilityForEvents(value, name));
                        }}
                    />
                    <div className="grid grid-rows-12 gap-5">
                        {data.map(item => (
                            <EventsGroup key={item.month} {...item} />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}

export default App;
