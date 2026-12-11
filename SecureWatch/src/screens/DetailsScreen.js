import { StyleSheet, Text, View, Linking ,TouchableOpacity} from "react-native";
import { Feather } from "@expo/vector-icons";

const DetailsScreen = ({ route }) => {
  const vulnerability = route.params.vulnerability;

  const references = vulnerability.references || [];

  const affectedProducts =
    vulnerability.configurations?.flatMap((configuration) =>
      configuration.nodes.flatMap((node) =>
        node.cpeMatch.map((item) => item.criteria),
      ),
    ) || [];

  const publishedDate = new Date(vulnerability.published).toLocaleDateString();

  const lastModifiedDate = new Date(
    vulnerability.lastModified,
  ).toLocaleDateString();

  const description =
    vulnerability.descriptions.find((item) => item.lang === "en")?.value ||
    "No description available.";

  const metrics = vulnerability.metrics;

  const cvss =
    metrics.cvssMetricV31?.[0]?.cvssData ||
    metrics.cvssMetricV30?.[0]?.cvssData ||
    metrics.cvssMetricV2?.[0]?.cvssData;

  const score = cvss?.baseScore ?? "N/A";

  const severity = cvss?.baseSeverity || "UNKNOWN";

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Vulnerability Details</Text>

      <TouchableOpacity style={styles.bookmarkButton}>
        <Feather name="bookmark" size={24} color="#238edf" />
      </TouchableOpacity>

      <Text style={styles.cveId}>{vulnerability.id}</Text>

      <Text style={styles.score}>CVSS Score: {score}</Text>

      <Text style={styles.severity}>Severity: {severity}</Text>
      <Text style={styles.date}>Published: {publishedDate}</Text>
      <Text style={styles.date}>Last Modified: {lastModifiedDate}</Text>

      <View style={styles.card}>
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
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eef2f7",
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  cveId: {
    fontSize: 18,
    fontWeight: "600",
  },

  score: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },
  severity: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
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
});

export default DetailsScreen;
