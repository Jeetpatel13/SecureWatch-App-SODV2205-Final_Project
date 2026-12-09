import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import DetailsScreen from "./src/screens/DetailsScreen";
import HomeScreen from "./src/screens/HomeScreen";
import SavedScreen from "./src/screens/SavedScreen";

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Mobile Application Final Project" }}
        />
        <Stack.Screen
          name="Details"
          component={DetailsScreen}
          options={{ title: "Details Screen" }}
        />
        <Stack.Screen
          name="Save"
          component={SavedScreen}
          options={{ title: "Saved Screen" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
