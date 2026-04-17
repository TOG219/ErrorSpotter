import "react-native-gesture-handler";
import { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { supabase } from "./utils/supabase";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AccountScreen from "./src/components/screens/AccountScreen";
import AwardScreen from "./src/components/screens/AwardScreen";
import ChallengeScreen from "./src/components/screens/ChallengeScreen";
import EditProfileScreen from "./src/components/screens/EditProfileScreen";
import HomeScreen from "./src/components/screens/HomeScreen";
import LeaderboardScreen from "./src/components/screens/LeaderboardScreen";
import LogInScreen from "./src/components/screens/LogInScreen";
import theme from "./src/styles/theme";
import { UserProvider } from "./src/context/UserContext";

const Stack = createNativeStackNavigator();

export const App = () => {
  return (
    <UserProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="LogInScreen"
          screenOptions={{
            headerStyle: { backgroundColor: theme.colors.navBackground },
            headerTintColor: theme.colors.white,
            headerTitleStyle: { fontWeight: "700" },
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
            options={{ title: "Account" }}
          />

          <Stack.Screen
            name="AwardScreen"
            component={AwardScreen}
            options={{ title: "Results" }}
          />

          <Stack.Screen
            name="ChallengeScreen"
            component={ChallengeScreen}
            options={{ title: "Challenge" }}
          />

          <Stack.Screen
            name="LeaderboardScreen"
            component={LeaderboardScreen}
            options={{ title: "Leaderboard" }}
          />

          <Stack.Screen
            name="EditProfileScreen"
            component={EditProfileScreen}
            options={{ title: "Edit Profile" }}
          />

          <Stack.Screen
            name="LogInScreen"
            component={LogInScreen}
            options={{ headerShown: false }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </UserProvider>
  );
};

const styles = StyleSheet.create({});

export default App;
