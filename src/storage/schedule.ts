import { openDB, type DBSchema } from 'idb';

import type { Schedule } from 'models/eventModel';

interface CalendarDB extends DBSchema {
    schedules: { key: number; value: Schedule };
}

function openCalendar() {
    return openDB<CalendarDB>('calendar', 1, {
        upgrade(db) {
            db.createObjectStore('schedules');
        },
    });
}

export async function readSchedule(year: number) {
    const db = await openCalendar();
    try {
        return await db.get('schedules', year);
    } finally {
        db.close();
    }
}

export async function saveSchedule(year: number, schedule: Schedule) {
    const db = await openCalendar();
    try {
        await db.put('schedules', schedule, year);
    } finally {
        db.close();
    }
}
