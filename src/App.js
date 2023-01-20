import './App.css';
import { useCallback, useEffect, useState } from 'react';

function App() {
    const dataURL = 'https://script.google.com/macros/s/AKfycbwLl3VhrIYLAeabCfZvtNW8ui0zRwUSNEO0R4Po2onp12-TsbKRII_EWKS7DRMeMzzX/exec';
    const [items, setItems] = useState([]);
    const [filterData, setFilterData] = useState([]);

    const getData = useCallback(async () => {
        try {
            const response = await fetch(dataURL);
            const {items, filterData} = await response.json();
            setItems(items);
            setFilterData(filterData);
        } catch (e) {
            console.log(e);
        }
    }, [setItems, setFilterData]);

    useEffect(() => {
        void getData();
    }, [getData]);
    return (
        <>
            {
                filterData.length > 0 && filterData.map(({id, name}) => {
                    const color = pickColor(id.substring(2, 6));
                    console.log(color);
                    return (
                        <button style={{backgroundColor: `${color}`}} onClick={() => console.log(id)}>{name}</button>
                    )
                })
            }
            {
                items.length > 0 && items.map(({startDate, expiredDate, title, description, type}, index) => {
                    return (
                        <div key={`${type}_${index}`}>
                            <i>{type}</i>
                            <div>
                                {
                                    startDate && <i>{startDate}</i>
                                }
                                <i>{expiredDate}</i>
                            </div>
                            <p>{description}</p>
                        </div>
                    );
                })
            }
        </>
    );
}

function pickColor(input_str) {

    //TODO: adjust base colour values below based on theme
    var baseRed = 128;
    var baseGreen = 128;
    var baseBlue = 128;

    //lazy seeded random hack to get values from 0 - 256
    //for seed just take bitwise XOR of first two chars
    var seed = input_str.charCodeAt(0) ^ input_str.charCodeAt(1);
    var rand_1 = Math.abs((Math.sin(seed++) * 10000)) % 256;
    var rand_2 = Math.abs((Math.sin(seed++) * 10000)) % 256;
    var rand_3 = Math.abs((Math.sin(seed++) * 10000)) % 256;

    //build colour
    var red = Math.round((rand_1 + baseRed) / 2);
    var green = Math.round((rand_2 + baseGreen) / 2);
    var blue = Math.round((rand_3 + baseBlue) / 2);

    return `rgba(${red}, ${green}, ${blue}, .8)` ;
}

export default App;
