
export const geocodeLocation = async (place) => {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(
        place
      )}`
    );

    const data = await response.json();

    console.log("Geocode Result:", data);

    if (!data || data.length === 0) {
      return null;
    }

    return {
      lat: parseFloat(data[0].lat),
      lon: parseFloat(data[0].lon),
    };
  } catch (error) {
    console.error("Geocoding Error:", error);
    return null;
  }
};

