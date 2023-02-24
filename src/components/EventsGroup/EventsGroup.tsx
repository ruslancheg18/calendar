import { FC } from 'react';

import Card from 'components/Card';
import { EventGroupByMonth } from 'models/eventModel';

const EventsGroup: FC<EventGroupByMonth> = ({ month, items }) => {
    const allItemsHidden = items.every(item => !item.isShown);

    return (
        <div hidden={allItemsHidden} className="pb-20">
            <h2 className="text-4xl font-medium">{month}</h2>
            <div className="pt-6 grid sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-4">
                {items.map((item, index) => {
                    return <Card key={`${month}_${index}_${item.type}`} {...item} />;
                })}
            </div>
        </div>
    );
};

export default EventsGroup;
