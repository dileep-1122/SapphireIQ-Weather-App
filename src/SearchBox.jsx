
import { useState } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";

function SearchBox({ onSearch, loading }) {
  const [city, setCity] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedCity = city.trim();

    if (trimmedCity.length < 2) {
      alert("Please enter a valid city name");
      return;
    }

    onSearch(trimmedCity);
    setCity("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <TextField
        fullWidth
        label="Enter City Name"
        variant="outlined"
        value={city}
        onChange={(event) => setCity(event.target.value)}
      />

      <Button
  type="submit"
  variant="contained"
  sx={{ mt: 2 }}
  disabled={loading}
>
  {loading ? 'Searching...' : 'Search Weather'}
</Button>

  
    </form>
  );
}

export default SearchBox;
