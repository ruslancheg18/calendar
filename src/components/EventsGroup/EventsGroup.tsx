import { FC } from 'react';

// @ts-ignore
import styles from './EventsGroup.module.css';

import Card from 'components/Card';
import { EventGroupByMonth } from 'models/eventModel';

const EventsGroup: FC<EventGroupByMonth> = props => {
    const { month, items } = props;
    const allItemsHidden = items.every(item => !item.isShown);

    return (
        <section className={styles.EventsGroup} hidden={allItemsHidden}>
            <h2 className={styles.Title}>{month}</h2>
            <div className={styles.Grid}>
                {items.map((item, index) => {
                    return (
                        <div key={`${month}_${index}_${item.type}`} className={styles.GridItem} hidden={!item.isShown}>
                            <Card {...item} />
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default EventsGroup;
