import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import React, { useState, useMemo } from "react";
import Leaderboard from "../UI/Leaderboard";
import Screen from "../layout/Screen";
import TopNavigationBar from "../UI/TopNavigationBar";
import theme from "../../styles/theme";
import users from "../../data/users";

const LeaderboardScreen = ({ navigation }) => {
  // Initialisations ---------------------
  const currentUser = users && users.length ? users[0] : null;
  // State -------------------------------
  const [filter, setFilter] = useState("Global");

  // Handlers ----------------------------
  const setGlobal = () => setFilter("Global");
  const setRegional = () => setFilter("Regional");

  // View --------------------------------
  const currentRegion = currentUser?.Region;

  const displayedUsers = useMemo(() => {
    if (filter === "Global") return users;
    if (!currentRegion) return users;
    return users.filter((u) => u.Region === currentRegion);
  }, [filter, currentRegion]);

  return (
    <Screen>
      <TopNavigationBar navigation={navigation} />
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Leaderboard</Text>
          {filter === "Regional" && currentRegion ? (
            <Text style={styles.regionLabel}>{currentRegion}</Text>
          ) : null}
          <Leaderboard users={displayedUsers} currentUser={currentUser} />
        </View>

        <View style={styles.toggleCard}>
          <Pressable
            onPress={setGlobal}
            style={[
              styles.toggleButton,
              filter === "Global" && styles.toggleActive,
            ]}
          >
            <Text
              style={[
                styles.toggleText,
                filter === "Global" && styles.toggleTextActive,
              ]}
            >
              Global
            </Text>
          </Pressable>
          <Pressable
            onPress={setRegional}
            style={[
              styles.toggleButton,
              filter === "Regional" && styles.toggleActive,
            ]}
          >
            <Text
              style={[
                styles.toggleText,
                filter === "Regional" && styles.toggleTextActive,
              ]}
            >
              Regional
            </Text>
          </Pressable>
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
    color: theme.colors.white,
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
    color: theme.colors.white,
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 8,
  },
  toggleCard: {
    width: "100%",
    backgroundColor: theme.colors.primary,
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 18,
    borderRadius: 4,
  },
  toggleButton: {
    paddingVertical: 10,
    paddingHorizontal: 24,
  },
  toggleActive: {
    backgroundColor: theme.colors.secondary,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 6,
  },
  toggleTextActive: {
    fontWeight: "700",
  },
  toggleText: {
    color: theme.colors.white,
    fontSize: theme.fonts.xl,
  },
});

export default LeaderboardScreen;
