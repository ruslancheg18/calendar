import { FC } from 'react';

// @ts-ignore
import styles from './Filter.module.css';

import { EventTypeExtended } from 'models/eventModel';

type Props = {
    filterData: Array<EventTypeExtended>;
    onSelect: (type: EventTypeExtended['id']) => void;
};

const Filter: FC<Props> = ({ filterData, onSelect }) => {
    return (
        <form className={styles.Filter}>
            <fieldset className={styles.Group}>
                <label className={styles.Label}>Тип мероприятия</label>
                <select className={styles.Select} onChange={event => onSelect(event.target.value)}>
                    {filterData.map((item: EventTypeExtended) => {
                        return (
                            <option key={item.id} selected={item.isActive} value={item.name}>
                                {item.name}
                            </option>
                        );
                    })}
                </select>
            </fieldset>
        </form>
    );
};

export default Filter;
