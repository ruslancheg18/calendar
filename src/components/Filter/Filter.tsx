import { FC } from 'react';

import { EventTypeExtended } from 'models/eventModel';

type Props = {
    filterData: Array<EventTypeExtended>;
    onClick: (type: EventTypeExtended['id']) => void;
};

const Filter: FC<Props> = ({ filterData, onClick }) => {
    return (
        <div className="flex flex-wrap gap-2 pb-[80px]">
            {filterData.map((item: EventTypeExtended) => {
                return <Button key={item.id} {...item} onClick={() => onClick(item.name)} />;
            })}
        </div>
    );
};

type ButtonProps = EventTypeExtended & { isActive: boolean; onClick: () => void };

const Button: FC<ButtonProps> = ({ name, isActive, onClick }) => {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`border-solid border-2 border-black py-[4px] px-[20px] rounded-[20px] ${
                isActive ? 'bg-black text-white' : ''
            }`}
        >
            {name}
        </button>
    );
};

export default Filter;
