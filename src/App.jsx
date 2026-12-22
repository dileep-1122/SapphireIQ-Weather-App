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
      setError(error.message);

    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">

      <Box sx={{ textAlign: 'center', mt: 5 }}>

        <Typography variant="h3">
          Weather App
        </Typography>

        <Typography variant="h5" sx={{ mt: 3, mb: 2 }}>
          Search Weather
        </Typography>

        <SearchBox
          onSearch={handleSearch}
          loading={loading}
        />

        {/* Loading Indicator */}
        {loading && (
          <Box sx={{ mt: 3 }}>
            <CircularProgress />

            <Typography sx={{ mt: 1 }}>
              Loading weather data...
            </Typography>
          </Box>
        )}

        {/* Error Message */}
        {error && (
          <Typography color="error" sx={{ mt: 2 }}>
            {error}
          </Typography>
        )}

        {/* Weather Information and Dynamic Message */}
        {!loading && !error && weather && (
          <>
            <InfoBox weather={weather} />

            <Typography sx={{ mt: 2 }} variant="h6">
              {weather.temperature > 30
                ? 'It is hot today! Stay hydrated.'
                : weather.temperature < 20
                ? 'The weather is cool today!'
                : 'The weather is pleasant today!'}
            </Typography>
          </>
        )}

        {/* Search History */}
        {searchHistory.length > 0 && (
          <Box sx={{ mt: 3 }}>

            <Typography variant="h5">
              Search History
            </Typography>

            {searchHistory.map((city, index) => (
              <Typography key={index} sx={{ mt: 1 }}>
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
