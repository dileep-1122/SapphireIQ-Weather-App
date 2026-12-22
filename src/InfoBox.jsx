import { Card, CardContent, Typography } from '@mui/material';

function InfoBox({ weather }) {
  if (!weather) {
    return null;
  }

  return (
    <Card sx={{ mt: 3 }}>
      <CardContent>
        <Typography variant="h5">
          {weather.city}, {weather.country}
        </Typography>

        <Typography variant="h4" sx={{ mt: 2 }}>
          {weather.temperature} °C
        </Typography>

        <Typography>
          Weather: {weather.description}
        </Typography>

        <Typography>
          Humidity: {weather.humidity}%
        </Typography>

        <Typography>
          Wind Speed: {weather.windSpeed} m/s
        </Typography>

        <Typography>
          Minimum Temperature: {weather.minTemp} °C
        </Typography>

        <Typography>
          Maximum Temperature: {weather.maxTemp} °C
        </Typography>
      </CardContent>
    </Card>
  );
}

export default InfoBox;