import Feather from "@expo/vector-icons/Feather";
import { Text, View } from "react-native";

const HomeScreen = () => {
  return (
    <View>
      <Text>Home Screen</Text>
      <Feather name="search" size={24} color="black" />
    </View>
  );
};

export default HomeScreen;
