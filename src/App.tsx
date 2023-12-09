import './index.css';
import { useCallback, useEffect, useState } from 'react';

// @ts-ignore
import styles from 'App.module.css';
import EventsGroup from 'components/EventsGroup';
import Filter from 'components/Filter';
import { ALL_EVENTS_FILTER, EMPTY_EVENT } from 'data';
import { EventModel, EventType, EventTypeExtended, EventGroups } from 'models/eventModel';
import { buildEventsData, extendEventTypes, setVisibilityForEvents } from 'utils';

const dataURL = `https://script.google.com/macros/s/${process.env.REACT_APP_EXCEL_APP_KEY}/exec`;

function App() {
    const [data, setData] = useState<EventGroups>([]);
    const [filterData, setFilterData] = useState<Array<EventTypeExtended>>([]);

    const getData = useCallback(async () => {
        try {
            const response = await fetch(dataURL);
            const { items, filterData }: { items: EventModel[]; filterData: EventType[] } = await response.json();
            const filters = extendEventTypes(filterData);
            const data = buildEventsData(items, filters);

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
        <div className={styles.App}>
            <h1
                className={styles.Title}
                dangerouslySetInnerHTML={{
                    __html: 'Календарь мероприятий <abbr>КИР</abbr> «Медвежий двор» на&nbsp;2023&nbsp;год',
                }}
            />
            {data.length > 0 && filterData.length > 0 && (
                <>
                    <Filter
                        filterData={filterData}
                        onSelect={name => {
                            setFilterData(prevData => {
                                return prevData.map(item => ({ ...item, isActive: item.name === name }));
                            });
                            setData(value => setVisibilityForEvents(value, name));
                        }}
                    />
                    <>
                        {data.map(item => (
                            <EventsGroup key={item.month} items={item.items} month={item.month} />
                        ))}
                    </>
                </>
            )}
        </div>
    );
}

export default App;
