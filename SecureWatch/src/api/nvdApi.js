import axios from "axios";

export default axios.create({
  baseURL: "https://services.nvd.nist.gov/rest/json/cves/2.0",
  headers: {
    apiKey: process.env.EXPO_PUBLIC_NVD_API_KEY,
  },
});
