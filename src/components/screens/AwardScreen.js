import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import Leaderboard from "../UI/Leaderboard";
import Screen from "../layout/Screen";
import TopNavigationBar from "../UI/TopNavigationBar";
import theme from "../../styles/theme";
import users from "../../data/users";

const AwardScreen = ({ navigation }) => {
  // Initialisations ---------------------
  const currentUser = users && users.length ? users[0] : null;
  // Always show global leaderboard on Award screen
  const displayedUsers = users;

  return (
    <Screen>
      <TopNavigationBar navigation={navigation} />
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Leaderboard</Text>
          <Leaderboard users={displayedUsers} currentUser={currentUser} />
        </View>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    alignItems: "center",
  },
  card: {
    width: "100%",
    backgroundColor: theme.colors.primary,
    padding: 18,
    borderRadius: 4,
    marginBottom: 20,
    height: 440,
  },
  title: {
    fontSize: 30,
    color: theme.colors.white,
    marginBottom: 12,
  },
  list: {
    flex: 1,
  },
  item: {
    paddingVertical: 6,
  },
  itemText: {
    color: "#fff",
    fontSize: 16,
  },
  currentItem: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 3,
    paddingHorizontal: 6,
  },
  currentItemText: {
    fontWeight: "700",
  },
  regionLabel: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 8,
  },
});

export default AwardScreen;
