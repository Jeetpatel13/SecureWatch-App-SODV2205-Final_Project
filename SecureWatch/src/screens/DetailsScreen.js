import {StyleSheet,Text,View,Linking,TouchableOpacity,ScrollView,} from "react-native";
import { Feather } from "@expo/vector-icons";

const DetailsScreen = ({ route }) => {
  const vulnerability = route.params.vulnerability;

  const references = vulnerability.references || [];

  const weaknesses =
    vulnerability.weaknesses?.flatMap((item) =>
      item.description
        .filter((weakness) => weakness.lang === "en")
        .map((weakness) => weakness.value),
    ) || [];

  const status = vulnerability.vulnStatus || "Unknown";

  const publishedDate = new Date(vulnerability.published).toLocaleDateString();

  const lastModifiedDate = new Date(
    vulnerability.lastModified,
  ).toLocaleDateString();

  const description =
    vulnerability.descriptions.find((item) => item.lang === "en")?.value ||
    "No description available.";

  const metrics = vulnerability.metrics;
  console.log("ALL METRICS:", metrics);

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
      <Text style={styles.title}>Vulnerability Details</Text>

      <TouchableOpacity style={styles.bookmarkButton}>
        <Feather name="bookmark" size={24} color="#238edf" />
      </TouchableOpacity>

      <View style={styles.card}>
        <Text style={styles.heading}>Vulnerability ID</Text>
        <Text style={styles.cveId}>{vulnerability.id}</Text>
      </View>

      <View style={styles.scoreCard}>
        <Text style={styles.scoreLabel}>CVSS SCORE</Text>
        <Text style={styles.score}>{score} / 10</Text>
      </View>

      <View style={styles.severityContainer}>
        <Text style={[styles.severity, { color: severityColor }]}>
          {severity}
        </Text>
      </View>
      <Text style={styles.date}>Published: {publishedDate}</Text>
      <Text style={styles.date}>Last Modified: {lastModifiedDate}</Text>

      <View style={styles.card}>
        <Text style={styles.heading}>Description</Text>
        <Text style={styles.description}>{description}</Text>
      </View>

      {/* <View style={styles.card}>
        <Text style={styles.heading}>Affected Products</Text>

        {affectedProducts.length > 0 ? (
          affectedProducts.map((product, index) => (
            <Text key={index} style={styles.description}>
              {product}
            </Text>
          ))
        ) : (
          <Text style={styles.description}>
            No affected product information available.
          </Text>
        )}
      </View> */}

      <View style={styles.card}>
        <Text style={styles.heading}>Weakness Classification (CWE)</Text>

        {weaknesses.length > 0 ? (
          weaknesses.map((weakness, index) => (
            <Text key={index} style={styles.description}>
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
        <Text style={styles.heading}>External References</Text>

        {references.length > 0 ? (
          references.map((reference, index) => (
            <Text
              key={index}
              style={styles.reference}
              onPress={() => Linking.openURL(reference.url)}
            >
              {reference.url}
            </Text>
          ))
        ) : (
          <Text>No external references available.</Text>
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

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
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

  bookmarkButton: {
    position: "absolute",
    top: 20,
    right: 20,
    padding: 10,
    zIndex: 1,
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
