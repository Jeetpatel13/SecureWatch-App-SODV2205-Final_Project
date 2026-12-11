import { StyleSheet, Text, View } from "react-native";

const DetailsScreen = ({ route }) => {
    const vulnerability = route.params.vulnerability;

    const description = vulnerability.descriptions.find(
    (item) => item.lang === "en"
)?.value || "No description available.";

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Vulnerability Details</Text>

            <Text style={styles.cveId}>
                {vulnerability.id}
            </Text>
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
});

export default DetailsScreen;
