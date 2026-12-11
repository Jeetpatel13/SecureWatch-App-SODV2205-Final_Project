import { Feather } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { Alert } from "react-native";
import { saveVulnerability } from "../hooks/useSavedVulnerabilities";
import useVulnerabilities from "../hooks/useVulnerabilities";

const HomeScreen = ({ navigation }) => {
  const [vulnerabilities, getApiData] = useVulnerabilities();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const handleSave = async (vulnerability) => {
    try {
      await saveVulnerability(vulnerability);

      Alert.alert(
        "Saved",
        `${vulnerability.id} is in your saved vulnerabilities.`,
      );
    } catch (error) {
      Alert.alert("Error", "Unable to save vulnerability.");
    }
  };

  const searchResult = () => {
    getApiData(search, filter);
  };

  const filterResult = (severity) => {
    setFilter(severity);
    getApiData(search, severity);
  };

  useEffect(() => {
    if (search === "") {
      getApiData("", filter);
    }
  }, [search]);

  const levels = ["ALL", "CRITICAL", "HIGH", "MEDIUM", "LOW"];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Feather name="shield" size={28} color="#4CAFFF" />
          <Text style={styles.pageTitle}>SecureWatch</Text>
        </View>

        <Feather name="activity" size={25} color="#4CAFFF" />
      </View>

      <View style={styles.searchContainer}>
        <Feather name="search" size={20} color="#777" />

        <TextInput
          style={styles.searchInput}
          placeholder="Search CVE ID or Keyword"
          value={search}
          onChangeText={setSearch}
        />

        <TouchableOpacity onPress={searchResult}>
          <Text style={styles.searchButton}>Search</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Filter by Severity</Text>

      <View style={styles.filterContainer}>
        {levels.map((level) => (
          <TouchableOpacity
            key={level}
            onPress={() => filterResult(level === "ALL" ? "" : level)}
            style={[
              styles.filterButton,
              filter === (level === "ALL" ? "" : level) &&
                styles.selectedFilter,
            ]}
          >
            <Text style={styles.filterText}>{level}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Recent Vulnerabilities</Text>

      <Text style={styles.resultCount}>{vulnerabilities.length} results</Text>

      <FlatList
        data={vulnerabilities}
        keyExtractor={(item) => item.cve.id}
        renderItem={({ item }) => {
          const description = item.cve.descriptions[0].value;

          const metrics = item.cve.metrics;

          const severity =
            metrics.cvssMetricV31?.[0]?.cvssData?.baseSeverity ||
            metrics.cvssMetricV30?.[0]?.cvssData?.baseSeverity ||
            metrics.cvssMetricV2?.[0]?.baseSeverity ||
            "N/A";

          return (
            <TouchableOpacity
              style={styles.card}
              onPress={() =>
                navigation.navigate("Details", {
                  vulnerability: item.cve,
                })
              }
            >
              <View style={styles.cardHeader}>
                <Text style={styles.cveId}>{item.cve.id}</Text>
                <TouchableOpacity
                  onPress={(event) => {
                    event.stopPropagation();
                    handleSave(item.cve);
                  }}
                  style={{ padding: 8, marginLeft: "40%" }}
                  accessibilityLabel={`Save ${item.cve.id}`}
                >
                  <Feather name="bookmark" size={22} color="#238edf" />
                </TouchableOpacity>
                {/* ------------------------------------------------------------------------ */}
                <View
                  style={[
                    styles.severityBadge,
                    severity === "CRITICAL" && styles.criticalBadge,
                    severity === "HIGH" && styles.highBadge,
                    severity === "MEDIUM" && styles.mediumBadge,
                    severity === "LOW" && styles.lowBadge,
                  ]}
                >
                  <Text style={styles.severityText}>{severity}</Text>
                </View>
                {/* ------------------------------------------------------------------------ */}
              </View>

              <Text style={styles.description}>
                {description} - {severity}
              </Text>

              <View style={styles.cardFooter}>
                <Feather name="calendar" size={14} color="#7d7c7c" />

                <Text style={styles.date}>
                  Published: {item.cve.published.substring(0, 10)}
                </Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />
      <TouchableOpacity
        style={styles.savedButton}
        onPress={() => navigation.navigate("Save")}
      >
        <Feather name="save" size={22} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eef2f7",
    paddingHorizontal: 16,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },

  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  pageTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginLeft: 10,
    color: "#183c79",
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 14,
    borderRadius: 12,
    marginTop: 20,
    marginBottom: 22,
    height: 55,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: "#172B4D",
  },

  searchButton: {
    color: "#1685D9",
    fontWeight: "bold",
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#172B4D",
    marginBottom: 12,
  },

  filterContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 22,
  },

  filterButton: {
    backgroundColor: "#FFFFFF",
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginRight: 7,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  selectedFilter: {
    backgroundColor: "#238edf",
  },

  filterText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#000000",
  },

  resultCount: {
    fontSize: 12,
    color: "#848484",
    marginBottom: 12,
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "white",
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E9EEF5",
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  cveId: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#183c79",
  },

  severityBadge: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 6,
  },

  criticalBadge: {
    backgroundColor: "#f9c0c0",
  },

  highBadge: {
    backgroundColor: "#fad2a3",
  },

  mediumBadge: {
    backgroundColor: "#faf0c0",
  },

  lowBadge: {
    backgroundColor: "#bbf7d0",
  },

  severityText: {
    fontSize: 10,
    fontWeight: "bold",
  },

  description: {
    fontSize: 13,
    color: "#625f5f",
    lineHeight: 20,
    marginBottom: 15,
  },

  cardFooter: {
    flexDirection: "row",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#cdcbcbcd",
    paddingTop: 10,
  },

  date: {
    fontSize: 11,
    color: "#7d7c7c",
    marginLeft: 6,
  },

  savedButton: {
    position: "absolute",
    bottom: 25,
    right: 20,
    backgroundColor: "#238edf",
    width: 55,
    height: 55,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },
});

export default HomeScreen;
