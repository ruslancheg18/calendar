import './index.css';
import { Analytics } from '@vercel/analytics/react';
import React, { useCallback, useEffect, useState } from 'react';

import styles from './App.module.css';
import EventsGroup from 'components/EventsGroup';
import SettingsPanel from 'components/SettingsPanel';
import { ALL_EVENTS_FILTER, EMPTY_EVENT } from 'data';
import { EventModel, EventType, EventTypeExtended, EventGroups } from 'models/eventModel';
import { buildEventsData, extendEventTypes, setVisibilityForEvents } from 'utils';
import { useShownFinishedEvents } from 'utils/useShownFinishedEvents';

const dataURL = `https://script.google.com/macros/s/${import.meta.env.VITE_EXCEL_APP_KEY}/exec`;

function App() {
    const date = new Date();
    const urlParams = new URLSearchParams(window.location.search);
    const year = urlParams.get('year') || date.getFullYear();
    const [data, setData] = useState<EventGroups>([]);
    const [filterData, setFilterData] = useState<Array<EventTypeExtended>>([]);
    const [activeEventType, setActiveEventType] = useState<EventTypeExtended['id']>('');
    const { isShownFinishedEvents, setIsShownFinishedEvents } = useShownFinishedEvents();

    const getData = useCallback(async () => {
        try {
            const response = await fetch(`${dataURL}?year=${year}`);
            const { items, filterData }: { items: EventModel[]; filterData: EventType[] } = await response.json();
            const filters = extendEventTypes(filterData);
            const data = buildEventsData(items, filters, ALL_EVENTS_FILTER.id, isShownFinishedEvents);

            setData(data);
            setFilterData([ALL_EVENTS_FILTER, ...filters, EMPTY_EVENT]);
            setActiveEventType(ALL_EVENTS_FILTER.id);
        } catch (error) {
            console.error('Не удалось загрузить мероприятия за ' + year + ' год', error);
        }
    }, [setData, setFilterData, isShownFinishedEvents, year]);

    useEffect(() => {
        if (data.length === 0) {
            void getData();
        }
    }, [data, getData]);

    useEffect(() => {
        setData(value => setVisibilityForEvents(value, activeEventType, isShownFinishedEvents));
    }, [isShownFinishedEvents, activeEventType]);

    if (data.length === 0) {
        return null;
    }

    return (
        <div className={styles.App}>
            <h1
                className={styles.Title}
                dangerouslySetInnerHTML={{
                    __html: `Календарь мероприятий <abbr>КИР</abbr> «Медвежий двор» на&nbsp;${year}&nbsp;год`,
                }}
            />
            {data.length > 0 && filterData.length > 0 && (
                <>
                    <SettingsPanel
                        activeEventType={activeEventType}
                        filterData={filterData}
                        isShownFinishedEvents={isShownFinishedEvents}
                        onSelectTypeOfEvent={setActiveEventType}
                        onChange={setIsShownFinishedEvents}
                    />
                    <>
                        {data.map(item => (
                            <EventsGroup key={item.month} items={item.items} month={item.month} />
                        ))}
                    </>
                </>
            )}

            <Analytics />
        </div>
    );
}

export default App;
