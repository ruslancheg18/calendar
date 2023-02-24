import { FC } from 'react';

import { EventModelExtended } from 'models/eventModel';
import { getDateString } from 'utils';

export type ModalProps = {
    data: EventModelExtended;
    isHidden: boolean;
    onHide: () => void;
};

const Modal: FC<ModalProps> = ({ isHidden, onHide, data }) => {
    const { startDate, expiredDate, title, location, responsiblePerson, description } = data;
    const date = getDateString(startDate, expiredDate);

    return (
        <div hidden={isHidden}>
            <div className="fixed bg-black opacity-75 w-full h-full inset-0" />
            <div className="overflow-y-auto fixed z-10 inset-0 h-full md:h-auto" onClick={onHide}>
                <div className="w-full h-auto min-h-[100vh] md:px-2 md:py-20 md:flex items-center h-full md:h-auto">
                    <div
                        className="bg-white md:rounded-xl w-full max-w-[835px] mx-auto relative min-h-full md:h-auto"
                        onClick={e => e.stopPropagation()}
                    >
                        <button className="p-3 absolute right-0 top-0" onClick={onHide}>
                            <img src="https://s.kontur.ru/common-v2/icons-ui/black/x/x-32-regular.svg" alt="" />
                        </button>
                        <div className="pt-10 p-5 sm:p-10 md:p-20">
                            <h2
                                className="text-lg md:text-4xl font-medium tracking-tighter"
                                dangerouslySetInnerHTML={{ __html: title || 'Событие ещё не&nbsp;назначено' }}
                            />
                            <div className="mt-6 text-base md:text-lg">
                                {location && <p className="mb-1">Место проведения: {location}</p>}
                                {responsiblePerson && <p className="mb-1">Ответственное лицо: {responsiblePerson}</p>}
                                <p>Когда: {date}</p>
                            </div>
                            {description && <p className="sm:pt-5 text-large md:text-xl">{description}</p>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Modal;
