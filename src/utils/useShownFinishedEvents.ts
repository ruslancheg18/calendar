import { useState } from 'react';

export function useShownFinishedEvents() {
    const KEY = 'isShownFinishedEvents';
    const localStorageValue = localStorage.getItem(KEY) || 'false';
    const defaultValue = JSON.parse(localStorageValue);
    const [state, setState] = useState<boolean>(defaultValue);

    function onChange(newValue: boolean) {
        setState(newValue);
        localStorage.setItem(KEY, `${newValue}`);
    }

    return {
        isShownFinishedEvents: state,
        setIsShownFinishedEvents: onChange,
    };
}
