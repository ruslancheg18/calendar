import { useEffect, useState } from 'react';

import styles from './ScheduleToast.module.css';

const messages = {
    checking: 'Проверяем актуальное расписание…',
    current: 'Данные актуальны',
    changed: 'Расписание обновлено',
};

export function ScheduleToast({ status }: { status: keyof typeof messages | 'error' }) {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        setVisible(true);
        if (status === 'checking' || status === 'error') return;

        const timer = window.setTimeout(() => setVisible(false), 3500);
        return () => window.clearTimeout(timer);
    }, [status]);

    return (
        <div role="status" aria-atomic="true" className={styles.Region}>
            {visible && status !== 'error' && (
                <div className={styles.Toast}>
                    {status === 'checking' ? (
                        <span aria-hidden="true" className={styles.Spinner} />
                    ) : (
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                            <path
                                d="m3 9 4 4 8-8"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    )}
                    {messages[status]}
                </div>
            )}
        </div>
    );
}
