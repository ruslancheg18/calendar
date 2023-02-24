import { FC } from 'react';

import Card from 'components/Card';
import { EventGroupByMonth, EventModelExtended } from 'models/eventModel';

type Props = EventGroupByMonth & {
    onClick: (item: EventModelExtended) => void;
};

const EventsGroup: FC<Props> = props => {
    const { month, items, onClick } = props;
    const allItemsHidden = items.every(item => !item.isShown);

    return (
        <div hidden={allItemsHidden} className="pb-20">
            <h2 className="text-4xl font-medium">{month}</h2>
            <div className="pt-6 grid sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-4">
                {items.map((item, index) => {
                    const props = {
                        ...item,
                        onClick: () => onClick(item),
                    };

                    return <Card key={`${month}_${index}_${item.type}`} {...props} />;
                })}
            </div>
        </div>
    );
};

export default EventsGroup;
