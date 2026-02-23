import { StyleSheet, Text, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AccountScreen from "./src/components/screens/AccountScreen";
import AwardScreen from "./src/components/screens/AwardScreen";
import ChallengeScreen from "./src/components/screens/ChallengeScreen";
import HomeScreen from "./src/components/screens/HomeScreen";
import LeaderboardScreen from "./src/components/screens/LeaderboardScreen";
import LogInScreen from "./src/components/screens/LogInScreen";

const Stack = createNativeStackNavigator();
//FIX NAVIGATION HOME -> CHALLENGE -> ACCOUNT -> BACK TO CHALLENGE SHOULD NOT BE POSSIBLE
export const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="HomeScreen" //HomeScreen AccountScreen
        screenOptions={{
          headerStyle: { backgroundColor: "black" },
          headerTintColor: "white",
        }}
      >
        <Stack.Screen
          name="HomeScreen"
          component={HomeScreen}
          options={{ title: "Home Screen" }}
        />

        <Stack.Screen
          name="AccountScreen"
          component={AccountScreen}
          options={{ title: "Account Screen" }}
        />

        <Stack.Screen
          name="AwardScreen"
          component={AwardScreen}
          options={{ title: "Award Screen" }}
        />

        <Stack.Screen
          name="ChallengeScreen"
          component={ChallengeScreen}
          options={{ title: "Challenge Screen" }}
        />

        <Stack.Screen
          name="LeaderboardScreen"
          component={LeaderboardScreen}
          options={{ title: "Leaderboard Screen" }}
        />

        <Stack.Screen
          name="LogInScreen"
          component={LogInScreen}
          options={{ title: "LogInScreen" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});

export default App;
