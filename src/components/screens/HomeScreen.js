import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Screen from "../layout/Screen";
import TopNavigationBar from "../UI/TopNavigationBar";

const HomeScreen = ({ navigation }) => {
  // Initialisations ---------------------
  // State -------------------------------
  // Handlers ----------------------------
  // View --------------------------------
  return (
    <Screen>
      <TopNavigationBar navigation={navigation} />
      <Text>Home Screen</Text>
    </Screen>
  );
};

const styles = StyleSheet.create({});

export default HomeScreen;
