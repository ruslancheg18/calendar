import './index.css';
import { Analytics } from '@vercel/analytics/react';
import { useMemo, useState } from 'react';

import styles from './App.module.css';
import EventsGroup from 'components/EventsGroup';
import SettingsPanel from 'components/SettingsPanel';
import { ALL_EVENTS_FILTER, EMPTY_EVENT } from 'data';
import { useEvents } from './hooks/useEvents';
import { buildEventsData, extendEventTypes } from 'utils';
import { getCalendarYear } from 'utils/dates';
import { useShownFinishedEvents } from 'utils/useShownFinishedEvents';

function App() {
    const year = getCalendarYear(window.location.search);
    const events = useEvents(year);
    const [activeEventType, setActiveEventType] = useState(ALL_EVENTS_FILTER.id);
    const { isShownFinishedEvents, setIsShownFinishedEvents } = useShownFinishedEvents();
    const filters = useMemo(() => extendEventTypes(events?.filterData ?? []), [events]);
    const filterData = [ALL_EVENTS_FILTER, ...filters, EMPTY_EVENT];
    const data = buildEventsData(events?.items ?? [], filters, activeEventType, isShownFinishedEvents);

    if (data.length === 0) {
        return null;
    }

    return (
        <div className={styles.App}>
            <h1 className={styles.Title}>
                Календарь мероприятий <abbr>КИР</abbr> «Медвежий двор» на&nbsp;{year}&nbsp;год
            </h1>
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
