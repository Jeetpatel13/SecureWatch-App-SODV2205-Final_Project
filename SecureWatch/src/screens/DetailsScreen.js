import { Feather } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const DetailsScreen = ({ navigation }) => {
  return (
    <View style={styles.containerStyle}>
      <Text style={styles.textStyle}>React Native Screen</Text>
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

  textStyle: {
    fontSize: 30,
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

export default DetailsScreen;
