import './index.css';
import { useCallback, useEffect, useState } from 'react';
import richtypo from 'richtypo';
// @ts-ignore
import rules from 'richtypo-rules-ru';

import Card from 'components/Card';
import { COLORS, MONTHS } from 'data';
import { EventModel, EventType, EventsGroupByMonth, EventTypeWithColor } from 'models/eventModel';

const dataURL =
    'https://script.google.com/macros/s/AKfycbytBqW5CwmuDEoeHR9Rm86eFd8AQBnWRxzfRhsL0MVyDycb5_uXV8-daxsT8QoNkzgx/exec';
const today = new Date();
today.setHours(0, 0, 0);

function App() {
    const [data, setData] = useState<Array<{ month: string; items: Array<EventModel> }>>([]);
    const [filterData, setFilterData] = useState<Array<EventTypeWithColor>>([]);

    const getData = useCallback(async () => {
        try {
            const response = await fetch(dataURL);
            const { items, filterData }: { items: Array<EventModel>; filterData: Array<EventType> } =
                await response.json();
            const object = items.reduce((acc: EventsGroupByMonth, obj: EventModel): EventsGroupByMonth => {
                const key = new Date(obj.expiredDate).getMonth();
                const group = acc[key] ?? [];

                return { ...acc, [key]: [...group, obj] };
            }, {} as EventsGroupByMonth);

            const data: Array<{ month: string; items: Array<EventModel> }> = Object.keys(object).map((key: any) => ({
                month: MONTHS[key],
                items: object[key],
            }));
            const filters = filterData.map(
                (item: EventType, index: number): EventTypeWithColor => ({
                    ...item,
                    color: COLORS[index],
                }),
            );

            setData(data);
            setFilterData(filters);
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
        <div className="bg-slate-50 px-2 pt-2 sm:px-4 sm:pt-[84px]">
            <div className="container mx-auto max-w-6xl">
                <h1
                    className="text-3xl sm:text-6xl font-black pb-20 mb-10"
                    dangerouslySetInnerHTML={{
                        __html: richtypo(rules, 'Календарь мероприятий КИР "Медвежий двор" на 2023 год'),
                    }}
                />
                {data.length > 0 && filterData.length > 0 && (
                    <div className="grid grid-rows-12 gap-5">
                        {data.map(({ month, items }, groupIndex) => {
                            return (
                                <div className="pb-20" key={`${month}_${groupIndex}`}>
                                    <h2 className="text-4xl font-medium pb-6">{month}</h2>
                                    <div className="grid sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-4">
                                        {items.map((item: EventModel) => {
                                            const filterItem = filterData.find(
                                                (element: EventTypeWithColor) => element.name === item.type,
                                            );
                                            const itemIsExpired = today > new Date(item.expiredDate);
                                            const cardProps = {
                                                ...item,
                                                itemIsExpired,
                                                color: filterItem?.color || 'slate',
                                            };

                                            return <Card key={item.expiredDate} {...cardProps} />;
                                        })}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}

export default App;
