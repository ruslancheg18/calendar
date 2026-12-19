import './index.css';
import { Analytics } from '@vercel/analytics/react';

import styles from './App.module.css';
import EventsGroup from 'components/EventsGroup';
import SettingsPanel from 'components/SettingsPanel';
import { useEvents } from './hooks/useEvents';
import { useEventFilters } from './hooks/useEventFilters';
import { getCalendarYear } from 'utils/dates';

function App() {
    const year = getCalendarYear(window.location.search);
    const events = useEvents(year);
    const { groups, settings } = useEventFilters(events);

    if (!events?.items.length) return null;

    return (
        <div className={styles.App}>
            <h1 className={styles.Title}>
                Календарь мероприятий <abbr>КИР</abbr> «Медвежий двор» на&nbsp;{year}&nbsp;год
            </h1>
            <SettingsPanel {...settings} />
            {groups.map(group => (
                <EventsGroup key={group.month} {...group} />
            ))}
            <Analytics />
        </div>
    );
}

export default App;
