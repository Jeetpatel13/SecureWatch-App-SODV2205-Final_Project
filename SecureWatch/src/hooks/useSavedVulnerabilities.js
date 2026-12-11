
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "savedVulnerabilities";

// Get all saved vulnerabilities
export const getSavedVulnerabilities = async () => {
  const data = await AsyncStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

// Save a vulnerability
export const saveVulnerability = async (vulnerability) => {
  const saved = await getSavedVulnerabilities();

  const alreadySaved = saved.some(
    (item) => item.id === vulnerability.id
  );

  if (!alreadySaved) {
    const updated = [...saved, vulnerability];

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updated)
    );
  }
};

// Remove a saved vulnerability
export const removeVulnerability = async (id) => {
  const saved = await getSavedVulnerabilities();

  const updated = saved.filter(
    (item) => item.id !== id
  );

  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updated)
  );

  return updated;
};

// Check whether a vulnerability is saved
export const isVulnerabilitySaved = async (id) => {
  const saved = await getSavedVulnerabilities();

  return saved.some((item) => item.id === id);
};
