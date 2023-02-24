import { FC, PropsWithChildren } from 'react';

import { EventModelExtended } from 'models/eventModel';
import { getDateString } from 'utils';

type CardProps = EventModelExtended & {
    onClick: () => void;
};

const Card: FC<CardProps> = props => {
    return (
        <Wrapper {...props}>
            <Inner {...props} />
        </Wrapper>
    );
};

const Wrapper: FC<PropsWithChildren & CardProps> = props => {
    const { itemIsExpired, color, isShown, onClick } = props;
    const classNames = `${
        itemIsExpired ? 'opacity-25' : ''
    } bg-${color}-200 rounded-[8px] sm:rounded-2xl p-4 sm:min-h-[16rem] text-left`;

    if (itemIsExpired || (!props.description && !props.responsiblePerson)) {
        return (
            <article className={classNames} hidden={!isShown}>
                {props.children}
            </article>
        );
    }

    return (
        <button className={classNames} hidden={!isShown} onClick={onClick}>
            {props.children}
        </button>
    );
};

const Inner: FC<CardProps> = props => {
    const { startDate, expiredDate, title, location } = props;
    const date = getDateString(startDate, expiredDate);

    return (
        <div className="flex flex-col h-full">
            <div className="grow">
                <h3
                    className="text-lg md:text-[22px] font-medium tracking-tighter"
                    dangerouslySetInnerHTML={{ __html: title || 'Событие ещё не&nbsp;назначено' }}
                />
                {location && <p className="sm:pt-2 text-base md:text-sm">{location}</p>}
            </div>
            <p className="font-medium text-base md:text-xl pt-5 md:pt-0">{date}</p>
        </div>
    );
};

export default Card;
