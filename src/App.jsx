
import { useState } from 'react';

import {
  Container,
  Typography,
  Box,
  CircularProgress
} from '@mui/material';

import SearchBox from './SearchBox';
import InfoBox from './InfoBox';
import { getWeatherInfo } from './weatherService';

function App() {
  const [weather, setWeather] = useState(null);
  const [searchHistory, setSearchHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (city) => {
    setLoading(true);
    setError('');
    setWeather(null);

    try {
      const data = await getWeatherInfo(city);

      setWeather(data);

      setSearchHistory((oldHistory) => [
        ...oldHistory,
        city
      ]);

    } catch (error) {
      if (error.message.includes('404')) {
        setError('City not found. Please enter a valid city name.');
      } else {
        setError('Something went wrong. Please try again.');
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <Container
  maxWidth={false}
  disableGutters
  sx={{
    minHeight: '100vh',
    width: '100%',
    maxWidth: 'none',
    py: 5,
    px: 2,
    background: 'linear-gradient(135deg, #ffc837 0%, #ff8008 100%)',

  }}
>
      <Box sx={{ textAlign: 'center', mt: 3 }}>

        <Typography variant="h3" color="white" fontWeight="bold">
          Weather App
        </Typography>

        <Typography variant="h5" sx={{ mt: 3, mb: 2 }} color="white">
          Search Weather
        </Typography>

        <SearchBox
          onSearch={handleSearch}
          loading={loading}
        />

        {loading && (
          <Box sx={{ mt: 3 }}>
            <CircularProgress sx={{ color: 'white' }} />
            <Typography sx={{ mt: 1 }} color="white">
              Loading weather data...
            </Typography>
          </Box>
        )}

        {error && (
          <Typography color="white" sx={{ mt: 2 }}>
            {error}
          </Typography>
        )}

        {!loading && !error && weather && (
          <>
            <InfoBox weather={weather} />

            <Typography sx={{ mt: 2 }} variant="h6" color="white">
              {weather.temperature > 30
                ? 'It is hot today! Stay hydrated.'
                : weather.temperature < 20
                ? 'The weather is cool today!'
                : 'The weather is pleasant today!'}
            </Typography>
          </>
        )}

        {searchHistory.length > 0 && (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h5" color="white">
              Search History
            </Typography>

            {searchHistory.map((city, index) => (
              <Typography key={index} sx={{ mt: 1 }} color="white">
                {index + 1}. {city}
              </Typography>
            ))}
          </Box>
        )}

      </Box>
    </Container>
  );
}

export default App;
