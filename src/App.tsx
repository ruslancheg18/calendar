import 'normalize.css';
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

    const offline = status === 'offline';
    const showNotice = offline || status === 'error';

    return (
        <div className={styles.App}>
            <h1 className={styles.Title}>
                Календарь мероприятий <abbr>КИР</abbr> «Медвежий двор» на&nbsp;{year}&nbsp;год
            </h1>
            {status !== 'reading' && !showNotice && <ScheduleToast status={status} />}
            <div aria-live="polite">
                {showNotice && (
                    <p className={styles.Notice}>
                        {offline ? 'Ты оффлайн.' : 'Не удалось обновить расписание.'}{' '}
                        {events ? 'Показана сохранённая копия' : 'Сохранённой копии на этот год нет'}{' '}
                        {!offline && (
                            <span className={styles.Action}>
                                —{' '}
                                <button className={styles.Retry} type="button" onClick={retry}>
                                    повторить
                                </button>
                            </span>
                        )}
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
