import classNames from 'classnames/bind';
import { FC, useMemo } from 'react';

// @ts-ignore
import styles from './Card.module.css';

import { EventModelExtended } from 'models/eventModel';
import { getDateString } from 'utils';

const cx = classNames.bind(styles);

const Card: FC<EventModelExtended> = props => {
    const { isExpired, color, responsiblePerson, location } = props;
    const date = useMemo(() => getDateString(props.startDate, props.expiredDate), [props.startDate, props.expiredDate]);
    const title = props.title || 'Событие ещё не&nbsp;назначено';

    return (
        <article className={cx({ Card: true, IsExpired: isExpired })} style={{ color }}>
            <h3 className={styles.Title} dangerouslySetInnerHTML={{ __html: title }} />
            {location && <p className={styles.Text}>{location}</p>}
            {responsiblePerson && <p className={styles.Text}>{responsiblePerson}</p>}
            <p className={styles.Date}>{date}</p>
        </article>
    );
};

export default Card;
