
import axios from "axios";

const GRAPH_KEY = "229bc373-b1ae-4b2a-acc0-ff13e1e8bd96";

export const getRoute = async (start, end) => {
  try {
    const url = `https://graphhopper.com/api/1/route?point=${start.lat},${start.lon}&point=${end.lat},${end.lon}&vehicle=car&points_encoded=false&key=${GRAPH_KEY}`;

    console.log("Route URL:", url);

    const response = await axios.get(url);

    console.log("GraphHopper Response:", response.data);

    return response.data;
  } catch (error) {
    console.error("Route Service Error:", error);
    return null;
  }
};

