import { useState, useEffect } from 'react'
import './mainInfo.css';


export default function WeatherInfo({ searched_city }) {



    const [city, setCity] = useState({});
    const [weather, setweather] = useState({});
    const [error, seterror] = useState(null);
    const [img, setimg] = useState(null);


    //const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=10&language=en&format=json`
    const UNSPLASH_API_KEY = "0w0Ew1EKsqXY_GQ7bV9MiPxfJua9OGPtwSHe8MoVx_M";

    useEffect(() => {
        if (searched_city === '') return;

        const fetchWeather = async () => {
            const geo_url = `https://geocoding-api.open-meteo.com/v1/search?name=${searched_city}&count=1&language=en&format=json`;
            const geo_response = await fetch(geo_url);
            const geo_data = await geo_response.json();
            const cityData = geo_data.results[0];
            setCity(cityData);



            const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${cityData.latitude}&longitude=${cityData.longitude}&current=temperature_2m,precipitation,rain,wind_speed_10m,wind_direction_10m&daily=temperature_2m_min,temperature_2m_max&timezone=auto`;
            const weather_response = await fetch(weatherUrl);
            const weather_data = await weather_response.json();
            setweather(weather_data);


            const imageUrl = `https://api.unsplash.com/search/photos?client_id=${UNSPLASH_API_KEY}&query=${searched_city}&orientation=portrait`;
            const image_response = await fetch(imageUrl);
            const image_data = await image_response.json();
            setimg(image_data.results[1]?.urls?.small || null);



        };

        fetchWeather();
    }, [searched_city])




    console.log(weather);




    return (
        <>

            <h2>Current Location:</h2>
            <h3>{`${city.name}, ${city.admin1}, ${city.country}`}</h3>

            <div className='weather-data' >

                <div style={{ backgroundImage: img ? `url(${img})` : 'none', backgroundRepeat: 'no-repeat', backgroundSize: 'contain', borderRadius: '14px' }}>
                    <div style={{ backgroundColor: "WHITE", opacity: "0.7", borderRadius: '14px', textAlign: 'center', width: '200px', marginLeft: '20px' }} >
                        <p style={{ fontSize: '40px' }}>{weather.current?.temperature_2m ? `${Math.round(weather.current.temperature_2m)} ${weather.current_units?.temperature_2m || '°C'}` : ''}</p></div>
                    <div style={{ backgroundColor: "WHITE", opacity: "0.7", borderRadius: '14px', textAlign: 'center', width: '200px', marginLeft: '20px', fontSize: '18px' }}><p> {new Date(weather.current?.time).toLocaleTimeString("en-GB", {
                        hour: "2-digit",
                        minute: "2-digit",
                        day: "2-digit",
                        month: "long",
                        year: "numeric"
                    })}</p></div>
                </div>

                <div className='additional-info'>

                    <div className='additional'>
                        <h4>{`Precipitation: ${weather.current?.precipitation || '0'}  ${weather.current_units?.precipitation || ''}`}</h4>
                    </div>

                    <div className='additional'>
                        <h4>{`Rain: ${weather.current?.rain || '0'}  ${weather.current_units?.rain || ''}`}</h4>
                    </div>

                    <div className='additional'>
                        <h4>{`Wind speed: ${weather.current?.wind_speed_10m || 'N/A'} ${weather.current_units?.wind_speed_10m || ''}`}</h4>
                    </div>

                    <div className='additional'>
                        <h4>{`Wind direction: ${weather.current?.wind_direction_10m || 'N/A'} ${weather.current_units?.wind_direction_10m || ''}`}</h4>
                    </div>
                </div>

            </div >


            <div>
                <h2>7 day forecast</h2>
                <div className='forecast-container'>
                    {weather.daily ? weather.daily.time.map((date, index) => (
                        <div className='forecast-card' key={index}>
                            <h4>{new Date(date).toLocaleDateString("en-GB", {
                                day: "2-digit",
                                month: "long",
                                year: "numeric"
                            })}</h4>
                            <p>{`Min: ${Math.round(weather.daily.temperature_2m_min[index])} ${weather.daily_units.temperature_2m_min || '°C'}`}</p>
                            <p>{`Max: ${Math.round(weather.daily.temperature_2m_max[index])} ${weather.daily_units.temperature_2m_max || '°C'}`}</p>
                        </div>
                    )) : <p>No forecast data available.</p>}
                </div>
            </div>


        </>
    )
}