import './searchbar.css';
import WeatherInfo from './mainInfo.jsx';
import { useState, useEffect } from 'react';

export default function Searchbar() {

    const [city, setCity] = useState('');



    return (
        <>

            <div id="header-container"><h1 id="main-heading">Atmosly<img src='/cloudy.png' alt="weather icon" id='weather-icon' /></h1></div>
            <div id='main-container'>

                <div id='search-container'><input type="text" placeholder="Search here for a city and press enter..." id="search-bar" onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                        setCity(e.target.value);
                    }
                }}
                /><img src='/search-icon.png' alt="search icon" id='search-icon'></img></div>


            </div>
            <WeatherInfo searched_city={city} />
        </>
    );
}