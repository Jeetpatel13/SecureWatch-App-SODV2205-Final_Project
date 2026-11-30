import { useEffect, useState } from "react";
import nvdApi from "../api/nvdApi";

const useVulnerabilities = () => {
  const [vulnerabilities, setVulnerabilities] = useState([]);

  useEffect(() => {
    getApiData();
  }, []);

  const getApiData = async () => {
    try {
      const response = await nvdApi.get("/", {
        params: {
          resultsPerPage: 10,
        },
      });

      setVulnerabilities(response.data.vulnerabilities);
      console.log("API requested");
    } catch (error) {
      console.error("API error:", error);
    }
  };
  return [vulnerabilities, getApiData];
};

export default useVulnerabilities;
