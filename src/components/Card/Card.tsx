import { FC } from 'react';

import { EventModelExtended } from 'models/eventModel';
import { getDateString } from 'utils';

const Card: FC<EventModelExtended> = props => {
    const { startDate, expiredDate, title, description, itemIsExpired, color, isShown } = props;
    const date = getDateString(startDate, expiredDate);

    return (
        <article
            className={`${
                itemIsExpired ? 'opacity-25' : ''
            } bg-${color}-200 rounded-[8px] sm:rounded-2xl p-4 sm:min-h-[16rem]`}
            hidden={!isShown}
        >
            <div className="flex flex-col h-full">
                <div className="grow">
                    <h3
                        className="text-lg md:text-[22px] font-medium tracking-tighter"
                        dangerouslySetInnerHTML={{ __html: title || 'Событие ещё не&nbsp;назначено' }}
                    />
                    {description && <p className="sm:pt-2 text-base md:text-sm">{description}</p>}
                </div>
                <p className="font-medium text-base md:text-xl pt-5 md:pt-0">{date}</p>
            </div>
        </article>
    );
};

export default Card;
