
import { useState } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";

function SearchBox() {
  const [city, setCity] = useState("");

  const handleChange = (event) => {
    setCity(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (city.trim() === "") {
      alert("Please enter a city name");
      return;
    }

    alert(`Searching weather for ${city}`);
    setCity("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Search Weather</h2>

      <TextField
        label="Enter City Name"
        variant="outlined"
        value={city}
        onChange={handleChange}
      />

      <Button type="submit" variant="contained">
        Search
      </Button>
    </form>
  );
}

export default SearchBox;
