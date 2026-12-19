import { useEffect, useRef, useState } from 'react';

import { fetchEvents, isSchedule } from '../api/events';
import { readSchedule, saveSchedule } from '../storage/schedule';
import type { Schedule } from 'models/eventModel';

type Status = 'reading' | 'offline' | 'checking' | 'current' | 'changed' | 'error';

export function useEvents(year: number) {
    const [events, setEvents] = useState<Schedule | null>(null);
    const [status, setStatus] = useState<Status>('reading');
    const [saved, setSaved] = useState<boolean | null>(null);
    const retry = useRef<() => void>(() => {});

    useEffect(() => {
        let schedule: Schedule | undefined;
        let storedVersion: string | undefined;
        let active: AbortController | undefined;
        let disposed = false;

        let initialized = false;

        async function load() {
            const cached = await readSchedule(year).catch(() => undefined);
            if (disposed) return;
            if (isSchedule(cached)) {
                schedule = cached;
                storedVersion = cached.version;
                setEvents(cached);
                setSaved(true);
            }
            initialized = true;
            void check();
        }

        async function check() {
            if (!initialized || document.hidden || active || disposed) return;
            if (!navigator.onLine) {
                setStatus('offline');
                return;
            }

            const controller = new AbortController();
            active = controller;
            setStatus('checking');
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
                if (active === controller) setStatus(navigator.onLine ? 'error' : 'offline');
            } finally {
                window.clearTimeout(timer);
                if (active === controller) active = undefined;
            }
        }

        function cancel() {
            active?.abort();
            active = undefined;
        }

        function onOffline() {
            if (!initialized) return;
            cancel();
            setStatus('offline');
        }

        function onVisibilityChange() {
            if (document.hidden) cancel();
            else void check();
        }

        function onPageShow(event: PageTransitionEvent) {
            if (event.persisted) void check();
        }

        setStatus('reading');
        setEvents(null);
        setSaved(null);
        retry.current = check;
        void load();
        document.addEventListener('visibilitychange', onVisibilityChange);
        window.addEventListener('pageshow', onPageShow);
        window.addEventListener('online', check);
        window.addEventListener('offline', onOffline);
        return () => {
            disposed = true;
            cancel();
            document.removeEventListener('visibilitychange', onVisibilityChange);
            window.removeEventListener('pageshow', onPageShow);
            window.removeEventListener('online', check);
            window.removeEventListener('offline', onOffline);
        };
    }, [year]);

    return { events, status, saved, retry: () => retry.current() };
}
