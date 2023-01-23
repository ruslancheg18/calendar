// import './index.css';
import { useCallback, useEffect, useState } from 'react';

import Day from 'components/Day';
import { COLORS, MONTHS } from 'data';
import { Index, EventType, EventsGroupByMonth, EventTypeWithColor } from 'models';
import { parseDate } from 'utils';

const dataURL =
    'https://script.google.com/macros/s/AKfycbwLl3VhrIYLAeabCfZvtNW8ui0zRwUSNEO0R4Po2onp12-TsbKRII_EWKS7DRMeMzzX/exec';
const currentDate = new Date();

function App() {
    const [data, setData] = useState<Array<{ month: string; items: Array<Index> }>>([]);
    const [filterData, setFilterData] = useState<Array<EventTypeWithColor>>([]);

    const getData = useCallback(async () => {
        try {
            const response = await fetch(dataURL);
            const { items, filterData }: { items: Array<Index>; filterData: Array<EventType> } = await response.json();
            const object = items.reduce((acc: EventsGroupByMonth, obj: Index): EventsGroupByMonth => {
                const key = new Date(obj.expiredDate).getMonth();
                const group = acc[key] ?? [];

                return { ...acc, [key]: [...group, obj] };
            }, {} as EventsGroupByMonth);

            const data: Array<{ month: string; items: Array<Index> }> = Object.keys(object).map((key: any) => ({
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

    return (
        <div className="font-sans bg-zinc-900">
            {data.length > 0 && filterData.length > 0 && (
                <div className="grid grid-rows-12 gap-5">
                    {data.map(({ month, items }, groupIndex) => {
                        return (
                            <div className={groupIndex % 2 === 0 ? 'pr-5' : 'pl-5'} key={month}>
                                <div className={`grid grid-cols-${items.length} gap-5`}>
                                    {items.map((item: Index, index: number) => {
                                        const { startDate, expiredDate, title, description, type } = item;
                                        const sDate = parseDate(startDate);
                                        const eDate = parseDate(expiredDate);
                                        const filterItem = filterData.find(
                                            (element: EventTypeWithColor) => element.name === type,
                                        );
                                        const itemIsExpired = currentDate > new Date(expiredDate);

                                        return (
                                            <div
                                                className={`${
                                                    itemIsExpired ? 'bg-slate-400 opacity-25' : 'bg-violet-50'
                                                } p-3 pb-32 relative overflow-hidden min-h-[16rem]`}
                                                key={`${type}_${index}`}
                                            >
                                                <div
                                                    className={`absolute rotate-45 -top-7 -right-7 w-14 h-14 bg-${
                                                        filterItem?.color ?? 'slate'
                                                    }-500`}
                                                />
                                                <p className="text-3xl font-medium tracking-tighter">{title}</p>
                                                {description && <p className="text-lg">{description}</p>}
                                                <div className="absolute -bottom-2 -right-0.5 text-right">
                                                    {sDate && <Day isSmall={true}>{sDate}</Day>}
                                                    <Day isSmall={!!sDate}>{eDate}</Day>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default App;
