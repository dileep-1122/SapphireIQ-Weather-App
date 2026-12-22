
import { useState } from 'react';
import { Button, Container, Typography } from '@mui/material';
import { getWeatherInfo } from './weatherService';

function App() {
  const [weather, setWeather] = useState(null);

  const testWeather = async () => {
    try {
      const data = await getWeatherInfo('Hyderabad');
      setWeather(data);
      console.log(data);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4">
        Weather API Test
      </Typography>

      <Button
        variant="contained"
        onClick={testWeather}
        sx={{ mt: 2 }}
      >
        Test Hyderabad Weather
      </Button>

      {weather && (
        <div>
          <Typography>City: {weather.city}</Typography>
          <Typography>Country: {weather.country}</Typography>
          <Typography>Temperature: {weather.temperature} °C</Typography>
          <Typography>Humidity: {weather.humidity}%</Typography>
          <Typography>Wind Speed: {weather.windSpeed} m/s</Typography>
          <Typography>Description: {weather.description}</Typography>
        </div>
      )}
    </Container>
  );
}

export default App;
