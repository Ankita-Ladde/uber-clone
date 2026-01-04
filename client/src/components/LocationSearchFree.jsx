import { useState } from "react";
import axios from "axios";

export default function LocationSearchFree({ placeholder, onSelect }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const searchLocation = async (text) => {
    if (text.length < 3) {
      setResults([]);
      return;
    }

    const res = await axios.get(
      "https://nominatim.openstreetmap.org/search",
      {
        params: {
          q: text,
          format: "json",
          addressdetails: 1,
          limit: 5,
        },
      }
    );

    setResults(res.data);
  };

  return (
    <div style={{ position: "relative", width: "250px" }}>
      <input
        type="text"
        placeholder={placeholder}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          searchLocation(e.target.value);
        }}
        style={{ padding: "8px", width: "100%" }}
      />

      {results.length > 0 && (
        <ul style={dropdownStyle}>
          {results.map((place) => (
            <li
              key={place.place_id}
              style={itemStyle}
              onClick={() => {
                onSelect(
                  {
                    lat: parseFloat(place.lat),
                    lng: parseFloat(place.lon),
                  },
                  place.display_name
                );
                setQuery(place.display_name);
                setResults([]);
              }}
            >
              {place.display_name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const dropdownStyle = {
  position: "absolute",
  top: "38px",
  left: 0,
  right: 0,
  background: "#fff",
  border: "1px solid #ccc",
  maxHeight: "150px",
  overflowY: "auto",
  zIndex: 1000,
};

const itemStyle = {
  padding: "8px",
  cursor: "pointer",
  borderBottom: "1px solid #eee",
};
