
import {
  StyleSheet,
  Text,
  View,
  Linking,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useCallback, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";

import {
  saveVulnerability,
  removeVulnerability,
  isVulnerabilitySaved,
} from "../hooks/useSavedVulnerabilities";

const DetailsScreen = ({ route }) => {
  const vulnerability = route.params.vulnerability;

  const [isSaved, setIsSaved] = useState(false);

  // Check if the vulnerability is already saved
  useFocusEffect(
    useCallback(() => {
      const checkSaved = async () => {
        try {
          const saved = await isVulnerabilitySaved(
            vulnerability.id
          );

          setIsSaved(saved);
        } catch (error) {
          console.error("Storage error:", error);
        }
      };

      checkSaved();
    }, [vulnerability.id])
  );

  // Save or remove vulnerability
  const handleBookmark = async () => {
    try {
      console.log("Bookmark clicked:", vulnerability.id);

      const alreadySaved = await isVulnerabilitySaved(
        vulnerability.id
      );

      if (alreadySaved) {
        await removeVulnerability(vulnerability.id);

        setIsSaved(false);

        Alert.alert(
          "Removed",
          "Vulnerability removed successfully."
        );
      } else {
        await saveVulnerability(vulnerability);

        setIsSaved(true);

        Alert.alert(
          "Saved",
          "Vulnerability saved successfully."
        );
      }
    } catch (error) {
      console.error("Bookmark error:", error);

      Alert.alert(
        "Error",
        error.message || "Unable to save vulnerability."
      );
    }
  };

  const references = vulnerability.references || [];

  const weaknesses =
    vulnerability.weaknesses?.flatMap((item) =>
      item.description
        .filter((weakness) => weakness.lang === "en")
        .map((weakness) => weakness.value)
    ) || [];

  const publishedDate = new Date(
    vulnerability.published
  ).toLocaleDateString();

  const lastModifiedDate = new Date(
    vulnerability.lastModified
  ).toLocaleDateString();

  const description =
    vulnerability.descriptions?.find(
      (item) => item.lang === "en"
    )?.value || "No description available.";

  const metrics = vulnerability.metrics || {};

  const cvss =
    metrics.cvssMetricV31?.[0]?.cvssData ||
    metrics.cvssMetricV30?.[0]?.cvssData ||
    metrics.cvssMetricV2?.[0]?.cvssData;

  const score = cvss?.baseScore ?? "N/A";

  const severity =
    cvss?.baseSeverity ||
    metrics.cvssMetricV31?.[0]?.baseSeverity ||
    metrics.cvssMetricV30?.[0]?.baseSeverity ||
    metrics.cvssMetricV2?.[0]?.baseSeverity ||
    "UNKNOWN";

  const severityColor =
    severity === "CRITICAL"
      ? "#B71C1C"
      : severity === "HIGH"
        ? "#E65100"
        : severity === "MEDIUM"
          ? "#F9A825"
          : severity === "LOW"
            ? "#2E7D32"
            : "#666666";

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.header}>
        <Text style={styles.title}>
          Vulnerability Details
        </Text>

        <TouchableOpacity
          style={styles.bookmarkButton}
          onPress={handleBookmark}
          accessibilityLabel={
            isSaved
              ? "Remove bookmark"
              : "Save vulnerability"
          }
        >
          <Ionicons
            name={
              isSaved
                ? "bookmark"
                : "bookmark-outline"
            }
            size={28}
            color="#238edf"
          />
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>
          Vulnerability ID
        </Text>

        <Text style={styles.cveId}>
          {vulnerability.id}
        </Text>
      </View>

      <View style={styles.scoreCard}>
        <Text style={styles.scoreLabel}>
          CVSS SCORE
        </Text>

        <Text style={styles.score}>
          {score} / 10
        </Text>
      </View>

      <View style={styles.severityContainer}>
        <Text
          style={[
            styles.severity,
            { color: severityColor },
          ]}
        >
          {severity}
        </Text>
      </View>

      <Text style={styles.date}>
        Published: {publishedDate}
      </Text>

      <Text style={styles.date}>
        Last Modified: {lastModifiedDate}
      </Text>

      <View style={styles.card}>
        <Text style={styles.heading}>
          Description
        </Text>

        <Text style={styles.description}>
          {description}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>
          Weakness Classification (CWE)
        </Text>

        {weaknesses.length > 0 ? (
          weaknesses.map((weakness, index) => (
            <Text
              key={index}
              style={styles.description}
            >
              {weakness}
            </Text>
          ))
        ) : (
          <Text style={styles.description}>
            No weakness information available.
          </Text>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>
          External References
        </Text>

        {references.length > 0 ? (
          references.map((reference, index) => (
            <Text
              key={index}
              style={styles.reference}
              onPress={() =>
                Linking.openURL(reference.url)
              }
            >
              {reference.url}
            </Text>
          ))
        ) : (
          <Text>
            No external references available.
          </Text>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eef2f7",
  },

  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  title: {
    flex: 1,
    fontSize: 24,
    fontWeight: "bold",
  },

  bookmarkButton: {
    padding: 10,
  },

  cveId: {
    fontSize: 18,
    fontWeight: "600",
    color: "#238edf",
  },

  score: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },

  severityContainer: {
    alignSelf: "flex-start",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 15,
  },

  severity: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#C62828",
  },

  date: {
    fontSize: 15,
    color: "#555",
    marginBottom: 15,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
  },

  heading: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },

  reference: {
    fontSize: 14,
    color: "#238edf",
    marginBottom: 12,
    textDecorationLine: "underline",
  },

  scoreCard: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
  },

  scoreLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#666666",
    marginBottom: 8,
  },

  description: {
    fontSize: 15,
    lineHeight: 23,
    color: "#444",
  },
});

export default DetailsScreen;
