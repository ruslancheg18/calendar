import { FC } from 'react';

import styles from './SettingsPanel.module.css';

import { EventTypeExtended } from 'models/eventModel';

type Props = {
    activeEventType: EventTypeExtended['id'];
    filterData: Array<EventTypeExtended>;
    isShownFinishedEvents: boolean;
    onSelectTypeOfEvent: (type: EventTypeExtended['id']) => void;
    onChange: (data: boolean) => void;
};

const SettingsPanel: FC<Props> = props => {
    const { activeEventType, filterData, isShownFinishedEvents, onSelectTypeOfEvent, onChange } = props;

    return (
        <form className={styles.SettingsPanel}>
            <fieldset className={styles.Group}>
                <label className={styles.Label}>Тип мероприятия</label>
                <select
                    className={styles.Select}
                    value={activeEventType}
                    onChange={event => onSelectTypeOfEvent(event.target.value)}
                >
                    {filterData.map((item: EventTypeExtended) => {
                        return (
                            <option key={item.id} value={item.id}>
                                {item.name}
                            </option>
                        );
                    })}
                </select>
            </fieldset>
            <fieldset className={styles.Group}>
                <label className={styles.Label}>Показать все прошедшие</label>
                <input
                    type="checkbox"
                    checked={isShownFinishedEvents}
                    onChange={() => onChange(!isShownFinishedEvents)}
                    className={styles.CheckboxToggle}
                />
            </fieldset>
        </form>
    );
};

export default SettingsPanel;
