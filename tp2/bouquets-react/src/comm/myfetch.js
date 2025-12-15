import { config } from "../config/config";
import axios from "axios";

export async function myFetch(url, options = {}) {
  const fullURL = `${config.apiURL}${url}`;
  console.log("🔗 Appel vers :", fullURL);

  if (config.useAxios) {
    const response = await axios({
      url: fullURL,
      method: options.method || "GET",
      data: options.body || {},
    });
    return response.data;
  } else {
    const response = await fetch(fullURL, options);
    return response.json();
  }
}
