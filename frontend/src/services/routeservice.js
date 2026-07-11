
import axios from "axios";

const GRAPH_KEY = "229bc373-b1ae-4b2a-acc0-ff13e1e8bd96";

export const getRoute = async (
  start,
  end,
  vehicle = "car"
) => {
  const url = `https://graphhopper.com/api/1/route?point=${start.lat},${start.lon}&point=${end.lat},${end.lon}&vehicle=${vehicle}&points_encoded=false&key=${GRAPH_KEY}`;

  const response = await axios.get(url);

  return response.data;
};

