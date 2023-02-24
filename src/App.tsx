import './index.css';
import { useCallback, useEffect, useState } from 'react';

import EventsGroup from 'components/EventsGroup';
import Filter from 'components/Filter';
import Modal from 'components/Modal';
import { ALL_EVENTS_FILTER, EMPTY_EVENT } from 'data';
import { EventModel, EventType, EventTypeExtended, EventGroups, EventModelExtended } from 'models/eventModel';
import { buildEventsData, extendEventTypes, setVisibilityForEvents } from 'utils';

const dataURL =
    'https://script.google.com/macros/s/AKfycbytBqW5CwmuDEoeHR9Rm86eFd8AQBnWRxzfRhsL0MVyDycb5_uXV8-daxsT8QoNkzgx/exec';

function App() {
    const [data, setData] = useState<EventGroups>([]);
    const [filterData, setFilterData] = useState<Array<EventTypeExtended>>([]);
    const [modalIsHidden, setModalIsHidden] = useState(true);
    const [chosenEvent, setChosenEvent] = useState<EventModelExtended>({} as EventModelExtended);

    const getData = useCallback(async () => {
        try {
            const response = await fetch(dataURL);
            const { items, filterData }: { items: EventModel[]; filterData: EventType[] } = await response.json();
            const filters = extendEventTypes(filterData);
            const data = buildEventsData(items, filters);

            setData(data);
            setFilterData([ALL_EVENTS_FILTER, ...filters, EMPTY_EVENT]);
        } catch (e) {
            console.log(e);
        }
    }, [setData, setFilterData]);

    useEffect(() => {
        void getData();

        document.body.classList.toggle('overflow-hidden', !modalIsHidden);
    }, [getData, modalIsHidden]);

    if (data.length === 0) {
        return null;
    }

    return (
        <div className="container mx-auto max-w-6xl">
            <h1
                className="text-3xl sm:text-6xl font-black pb-[32px] sm:pb-[48px]"
                dangerouslySetInnerHTML={{
                    __html: 'Календарь мероприятий <abbr>КИР</abbr> «Медвежий двор» на&nbsp;2023&nbsp;год',
                }}
            />
            {data.length > 0 && filterData.length > 0 && (
                <>
                    <Filter
                        filterData={filterData}
                        onClick={name => {
                            setFilterData(prevData => {
                                return prevData.map(item => ({ ...item, isActive: item.name === name }));
                            });
                            setData(value => setVisibilityForEvents(value, name));
                        }}
                    />
                    <div className="grid grid-rows-12 gap-5">
                        {data.map(item => (
                            <EventsGroup
                                key={item.month}
                                items={item.items}
                                month={item.month}
                                onClick={clickedItem => {
                                    setModalIsHidden(isHidden => !isHidden);
                                    setChosenEvent(clickedItem);
                                }}
                            />
                        ))}
                    </div>
                    <Modal
                        data={chosenEvent}
                        isHidden={modalIsHidden}
                        onHide={() => setModalIsHidden(isHidden => !isHidden)}
                    />
                </>
            )}
        </div>
    );
}

export default App;
