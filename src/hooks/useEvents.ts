import { useEffect, useRef, useState } from 'react';

import { fetchEvents, isSchedule } from '../api/events';
import { readSchedule, saveSchedule } from '../storage/schedule';
import type { Schedule } from 'models/eventModel';

type Status = 'checking' | 'current' | 'changed' | 'error';

export function useEvents(year: number) {
    const [events, setEvents] = useState<Schedule | null>(null);
    const [status, setStatus] = useState<Status>('checking');
    const [saved, setSaved] = useState<boolean | null>(null);
    const retry = useRef<() => void>(() => {});

    useEffect(() => {
        let schedule: Schedule | undefined;
        let storedVersion: string | undefined;
        let active: AbortController | undefined;
        let disposed = false;

        async function check() {
            if (document.hidden || active || disposed) return;
            const controller = new AbortController();
            active = controller;
            setStatus('checking');

            if (!schedule) {
                const cached = await readSchedule(year).catch(() => undefined);
                if (active !== controller) return;
                if (isSchedule(cached)) {
                    schedule = cached;
                    storedVersion = cached.version;
                    setEvents(cached);
                    setSaved(true);
                }
            }

            const timer = window.setTimeout(() => controller.abort(), 15000);
            try {
                const next = await fetchEvents(year, schedule?.version, controller.signal);
                if (active !== controller) return;
                const changed = !!schedule && !!next;
                if (next) {
                    schedule = next;
                    setEvents(next);
                    setSaved(null);
                }
                setStatus(changed ? 'changed' : 'current');

                if (schedule && schedule.version !== storedVersion) {
                    const success = await saveSchedule(year, schedule).then(
                        () => true,
                        () => false,
                    );
                    if (active !== controller) return;
                    if (success) storedVersion = schedule.version;
                    setSaved(success);
                }
            } catch {
                if (active === controller) setStatus('error');
            } finally {
                window.clearTimeout(timer);
                if (active === controller) active = undefined;
            }
        }

        function cancel() {
            active?.abort();
            active = undefined;
        }

        function onVisibilityChange() {
            if (document.hidden) cancel();
            else void check();
        }

        function onPageShow(event: PageTransitionEvent) {
            if (event.persisted) void check();
        }

        setEvents(null);
        setSaved(null);
        retry.current = check;
        void check();
        document.addEventListener('visibilitychange', onVisibilityChange);
        window.addEventListener('pageshow', onPageShow);
        window.addEventListener('online', check);
        return () => {
            disposed = true;
            cancel();
            document.removeEventListener('visibilitychange', onVisibilityChange);
            window.removeEventListener('pageshow', onPageShow);
            window.removeEventListener('online', check);
        };
    }, [year]);

    return { events, status, saved, retry: () => retry.current() };
}
