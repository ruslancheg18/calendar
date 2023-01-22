// import './index.css';
import { useCallback, useEffect, useState } from 'react';

const months = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
const colors = ['red', 'orange', 'amber', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose'];
const currentDate = new Date();

function App() {
    const dataURL = 'https://script.google.com/macros/s/AKfycbwLl3VhrIYLAeabCfZvtNW8ui0zRwUSNEO0R4Po2onp12-TsbKRII_EWKS7DRMeMzzX/exec';
    const [data, setData] = useState([]);
    const [filterData, setFilterData] = useState([]);

    const getData = useCallback(async () => {
        try {
            const response = await fetch(dataURL);
            const {items, filterData} = await response.json();
            const object = items.reduce((acc, obj) => {
                const key = new Date(obj['expiredDate']).getMonth();
                const group = acc[key] ?? [];

                return {...acc, [key]: [...group, obj]};
            }, {});

            const data = Object.keys(object).map(key => ({month: months[key], items: object[key]}));
            const filters = filterData.map((item, index) => ({...item, color: colors[index]}))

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
            {
                data.length > 0 && filterData.length > 0 && (
                    <div className="grid grid-rows-12 gap-5">
                        {
                            data.map(({month, items}, groupIndex) => {
                                return (
                                    <div className={groupIndex % 2 === 0 ? "pr-5" : "pl-5"} key={month}>
                                        <div className={`grid grid-cols-${items.length} gap-5`}>
                                            {
                                                items.map(({startDate, expiredDate, title, description, type}, index) => {
                                                    const sDate = parseDate(startDate);
                                                    const eDate = parseDate(expiredDate);
                                                    const color = filterData?.find(element => element.name === type).color ?? 'slate';
                                                    const itemIsExpired = currentDate > new Date(expiredDate);

                                                    return (
                                                        <div className={`${itemIsExpired ? "bg-slate-400 opacity-25" : "bg-violet-50"} p-3 pb-32 relative overflow-hidden min-h-[16rem]`} key={`${type}_${index}`}>
                                                            <div className={`absolute rotate-45 -top-7 -right-7 w-14 h-14 bg-${color}-500`} />
                                                            <p className="text-3xl font-medium tracking-tighter">{title}</p>
                                                            {description && <p className="text-lg">{description}</p>}
                                                            {
                                                                sDate && <Day isLeft={true}>{sDate}</Day>
                                                            }
                                                            <Day>{eDate}</Day>
                                                        </div>
                                                    );
                                                })
                                            }
                                        </div>
                                    </div>
                                );
                            })
                        }
                    </div>
                )
            }
        </div>
    );
}

const Day = ({ children, isLeft = false}) => {
    return (
        <div className={`absolute -bottom-2 ${isLeft ? "-left-0.5" : "-right-0.5"}`}>
            <div className="text-8xl text-zinc-900 font-black tracking-tighter">
                {children}
            </div>
        </div>
    )
}

function parseDate(dateString) {
    if (!dateString) {
        return null;
    }

    const date = new Date(dateString);
    let day = date.getDate();
    let month = date.getMonth() + 1;

    day = day < 10 ? `0${day}` : day;
    month = month < 10 ? `0${month}` : month;

    return `${day}.${month}`
}

export default App;
