import 'normalize.css';
import { useEffect, useState } from 'react';
import './index.css';
import { Analytics } from '@vercel/analytics/react';

import styles from './App.module.css';
import EventsGroup from 'components/EventsGroup';
import { ScheduleToast } from 'components/ScheduleToast';
import SettingsPanel from 'components/SettingsPanel';
import { useEvents } from './hooks/useEvents';
import { useEventFilters } from './hooks/useEventFilters';
import { getCalendarYear } from 'utils/dates';

function App() {
    const year = getCalendarYear(window.location.search);
    const { events, status, saved, retry } = useEvents(year);
    const { groups, settings } = useEventFilters(events);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const workers = navigator.serviceWorker;
        if (!workers) return;
        const update = () => setReady(!!workers.controller);
        update();
        workers.addEventListener('controllerchange', update);
        return () => workers.removeEventListener('controllerchange', update);
    }, []);

    return (
        <div className={styles.App}>
            <h1 className={styles.Title}>
                Календарь мероприятий <abbr>КИР</abbr> «Медвежий двор» на&nbsp;{year}&nbsp;год
            </h1>
            <ScheduleToast status={status} />
            <div aria-live="polite">
                {saved && ready && <p className={styles.OfflineReady}>Календарь доступен без интернета</p>}
                {status === 'error' && (
                    <p>
                        {events
                            ? 'Показана сохранённая версия. Данные могут устареть.'
                            : 'Не удалось загрузить календарь. Подключитесь к интернету, чтобы сохранить события на устройстве.'}{' '}
                        <button type="button" onClick={retry}>
                            Повторить
                        </button>
                    </p>
                )}
                {saved === false && <p>Не удалось сохранить события для просмотра без сети.</p>}
                {events?.items.length === 0 && <p>На этот год мероприятий пока нет.</p>}
            </div>
            {!!events?.items.length && <SettingsPanel {...settings} />}
            {groups.map(group => (
                <EventsGroup key={group.month} {...group} />
            ))}
            <Analytics />
        </div>
    );
}

export default App;
