import { useState } from 'react';

import {
  Container,
  Typography,
  Box
} from '@mui/material';

import SearchBox from './SearchBox';
import InfoBox from './InfoBox';
import { getWeatherInfo } from './weatherService';

function App() {
  const [weather, setWeather] = useState(null);

  const handleSearch = async (city) => {
    try {
      const data = await getWeatherInfo(city);
      setWeather(data);
    } catch (error) {
      alert(error.message);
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

        <SearchBox onSearch={handleSearch} />

        <InfoBox weather={weather} />

      </Box>
    </Container>
  );
}

export default App;