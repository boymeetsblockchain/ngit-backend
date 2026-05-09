const base_url = "https://api.api-ninjas.com";
import axios from "axios";
const apiKey = process.env.API_NINJAS_KEY;

// version is using native fetch

export const fetchFromApi = async () => {
  try {
    const response = await fetch(`${base_url}/v2/randomuser`, {
      headers: {
        "X-API-KEY": apiKey,
      },
    });
    return await response.json();
  } catch (error) {
    console.error(error);
    throw new Error("Failed to fetch from API");
  }
};

export const fetchFromApiWithAxios = async () => {
  try {
    const response = await axios.get(
      `${base_url}/v2/randomuser?count=20&gender=male&locale=en_US`,
      {
        headers: {
          "X-API-KEY": apiKey,
        },
      },
    );

    console.log("===== API Response =====");
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to fetch from API");
  }
};
