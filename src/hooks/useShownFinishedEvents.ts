import { useState } from 'react';

export function useShownFinishedEvents() {
    const KEY = 'isShownFinishedEvents';
    const [state, setState] = useState(() => localStorage.getItem(KEY) === 'true');

    function onChange(newValue: boolean) {
        setState(newValue);
        localStorage.setItem(KEY, `${newValue}`);
    }

    return {
        isShownFinishedEvents: state,
        setIsShownFinishedEvents: onChange,
    };
}
