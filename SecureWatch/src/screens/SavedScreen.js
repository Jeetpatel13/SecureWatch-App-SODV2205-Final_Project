
import { Feather } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import {
  getSavedVulnerabilities,
  removeVulnerability,
} from "../hooks/useSavedVulnerabilities";

const SavedScreen = ({ navigation }) => {
  const [saved, setSaved] = useState([]);

  const loadSaved = async () => {
    try {
      const data = await getSavedVulnerabilities();
      setSaved(data);
    } catch (error) {
      Alert.alert("Error", "Unable to load saved vulnerabilities.");
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadSaved();
    }, [])
  );

  const handleRemove = async (id) => {
    try {
      const updated = await removeVulnerability(id);
      setSaved(updated);
    } catch (error) {
      Alert.alert("Error", "Unable to remove vulnerability.");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Feather name="bookmark" size={28} color="#4CAFFF" />
        <Text style={styles.title}>Saved Vulnerabilities</Text>
      </View>

      <Text style={styles.resultCount}>
        {saved.length} saved vulnerabilities
      </Text>

      <FlatList
        data={saved}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <TouchableOpacity
                style={styles.cardTitle}
                onPress={() =>
                  navigation.navigate("Details", {
                    vulnerability: item,
                  })
                }
              >
                <Text style={styles.cveId}>{item.id}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => handleRemove(item.id)}
                accessibilityLabel={`Remove ${item.id}`}
              >
                <Feather
                  name="bookmark"
                  size={23}
                  color="#238edf"
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={() =>
                navigation.navigate("Details", {
                  vulnerability: item,
                })
              }
            >
              <Text style={styles.description} numberOfLines={3}>
                {item.descriptions?.find(
                  (description) => description.lang === "en"
                )?.value ||
                  item.descriptions?.[0]?.value ||
                  "No description available"}
              </Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Feather name="bookmark" size={55} color="#A0AEC0" />
            <Text style={styles.emptyTitle}>
              No saved vulnerabilities
            </Text>
            <Text style={styles.emptyText}>
              Bookmark vulnerabilities to view them here.
            </Text>
          </View>
        }
        ListFooterComponent={
          saved.length > 0 ? (
            <View style={styles.emptyContainer}>
              <Feather name="bookmark" size={35} color="#A0AEC0" />
              <Text style={styles.emptyText}>
                No more saved vulnerabilities
              </Text>
            </View>
          ) : null
        }
      />

      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("Home")}
        >
          <Feather name="home" size={24} color="#64748B" />
          <Text style={styles.navText}>Dashboard</Text>
        </TouchableOpacity>

        <View style={[styles.navItem, styles.activeNav]}>
          <Feather name="bookmark" size={24} color="#238edf" />
          <Text style={styles.activeText}>Saved</Text>
        </View>
      </View>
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
    alignItems: "center",
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#183c79",
    marginLeft: 10,
  },

  resultCount: {
    fontSize: 13,
    color: "#848484",
    marginVertical: 15,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  cardTitle: {
    flex: 1,
  },

  cveId: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#183c79",
  },

  description: {
    fontSize: 13,
    color: "#625f5f",
    lineHeight: 20,
  },

  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 45,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#64748B",
    marginTop: 15,
  },

  emptyText: {
    fontSize: 13,
    color: "#848484",
    textAlign: "center",
    marginTop: 10,
  },

  bottomNav: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
    paddingVertical: 10,
  },

  navItem: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
  },

  activeNav: {
    backgroundColor: "#E3F2FD",
    borderRadius: 10,
  },

  navText: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 5,
  },

  activeText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#238edf",
    marginTop: 5,
  },
});

export default SavedScreen;
