const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export async function getWeatherInfo(city) {

  const API_URL = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

  try {

    const response = await fetch(API_URL);
    if (!response.ok) {
  const errorData = await response.json();

  throw new Error(
    `API Error ${response.status}: ${errorData.message}`
  );
}

   

    const jsonResponse = await response.json();

    const weatherInfo = {
      city: jsonResponse.name,
      country: jsonResponse.sys.country,
      temperature: jsonResponse.main.temp,
      minTemp: jsonResponse.main.temp_min,
      maxTemp: jsonResponse.main.temp_max,
      humidity: jsonResponse.main.humidity,
      windSpeed: jsonResponse.wind.speed,
      description: jsonResponse.weather[0].description
    };

    return weatherInfo;

  } catch (error) {

    console.error('Weather API Error:', error.message);

    throw error;

  }
}
