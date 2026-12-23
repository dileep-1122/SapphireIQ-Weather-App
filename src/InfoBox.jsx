
import {
  Card,
  CardContent,
  Typography,
  Box
} from '@mui/material';

function InfoBox({ weather }) {
  if (!weather) {
    return null;
  }

  return (
    <Card
      sx={{
        mt: 4,
        borderRadius: 4,
        backgroundColor: '#ffffff',
        boxShadow: '0 8px 25px rgba(0,0,0,0.18)',
        textAlign: 'left',
        overflow: 'hidden'
      }}
    >
      <CardContent sx={{ p: 3 }}>

        {/* Sunrise Image */}
        <Box
          component="img"
          src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900&auto=format&fit=crop"
          alt="Beautiful sunrise"
          sx={{
            width: '100%',
            height: 160,
            objectFit: 'cover',
            borderRadius: 3,
            mb: 3
          }}
        />

        {/* City Name */}
        <Typography
          variant="h5"
          fontWeight="bold"
          color="#333"
          textAlign="center"
        >
          📍 {weather.city}, {weather.country}
        </Typography>

        {/* Temperature */}
        <Typography
          variant="h2"
          fontWeight="bold"
          color="#ff8008"
          textAlign="center"
          sx={{ mt: 2 }}
        >
          {weather.temperature.toFixed(1)}°C
        </Typography>

        {/* Weather Description */}
        <Typography
          variant="h6"
          textAlign="center"
          color="#666"
          sx={{
            textTransform: 'capitalize',
            mb: 3
          }}
        >
          {weather.description}
        </Typography>

        {/* Weather Details */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 2
          }}
        >

          {/* Humidity */}
          <Box
            sx={{
              p: 2,
              bgcolor: '#fff3e0',
              borderRadius: 3
            }}
          >
            <Typography color="#e65100">
              💧 Humidity
            </Typography>

            <Typography variant="h6" fontWeight="bold">
              {weather.humidity}%
            </Typography>
          </Box>

          {/* Wind Speed */}
          <Box
            sx={{
              p: 2,
              bgcolor: '#e3f2fd',
              borderRadius: 3
            }}
          >
            <Typography color="#1565c0">
              💨 Wind Speed
            </Typography>

            <Typography variant="h6" fontWeight="bold">
              {weather.windSpeed} m/s
            </Typography>
          </Box>

          {/* Minimum Temperature */}
          <Box
            sx={{
              p: 2,
              bgcolor: '#fce4ec',
              borderRadius: 3
            }}
          >
            <Typography color="#c2185b">
              🌡️ Min Temp
            </Typography>

            <Typography variant="h6" fontWeight="bold">
              {weather.minTemp.toFixed(1)}°C
            </Typography>
          </Box>

          {/* Maximum Temperature */}
          <Box
            sx={{
              p: 2,
              bgcolor: '#e8f5e9',
              borderRadius: 3
            }}
          >
            <Typography color="#2e7d32">
              ☀️ Max Temp
            </Typography>

            <Typography variant="h6" fontWeight="bold">
              {weather.maxTemp.toFixed(1)}°C
            </Typography>
          </Box>

        </Box>

      </CardContent>
    </Card>
  );
}

export default InfoBox;
