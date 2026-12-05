import { useEffect, useState } from "react";
import nvdApi from "../api/nvdApi";

const useVulnerabilities = () => {
  const [vulnerabilities, setVulnerabilities] = useState([]);

  useEffect(() => {
    getApiData();
  }, []);

  const getApiData = async (search = "", severity = "") => {
    try {
      const params = {
        resultsPerPage: 20,
      };

      if (search !== "") {
        if (search.toUpperCase().startsWith("CVE-")) {
          params.cveId = search;
        } else {
          params.keywordSearch = search;
        }
      }

      if (severity !== "") {
        params.cvssV3Severity = severity;
      }

      const response = await nvdApi.get("/", {
        params: params,
      });

      setVulnerabilities(response.data.vulnerabilities);
      console.log("Search completed");
    } catch (error) {
      console.error("API error:", error);
    }
  };

  return [vulnerabilities, getApiData];
};

export default useVulnerabilities;
