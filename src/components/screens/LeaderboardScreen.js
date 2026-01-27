import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import React, { useState, useMemo } from "react";
import Screen from "../layout/Screen";
import TopNavigationBar from "../UI/TopNavigationBar";
import users from "../../data/users";

const LeaderboardScreen = ({ navigation }) => {
  // Initialisations ---------------------
  const CURRENT_USER_ID = 1; // TODO: replace with real auth/current-user source

  // State -------------------------------
  const [filter, setFilter] = useState("Global");

  // Handlers ----------------------------
  const setGlobal = () => setFilter("Global");
  const setRegional = () => setFilter("Regional");

  // View --------------------------------
  // Possibly show abbreviation of region eg. EU, AUS etc?
  const currentRegion = users.find((u) => u.UserID === CURRENT_USER_ID)?.Region;

  const displayed = useMemo(() => {
    const sorted = [...users].sort(
      (a, b) => (b.CurrentPoints || 0) - (a.CurrentPoints || 0),
    );
    if (filter === "Global") return sorted;
    if (!currentRegion) return sorted;

    return sorted.filter((u) => u.Region === currentRegion);
  }, [filter, users, currentRegion]);

  return (
    <Screen>
      <TopNavigationBar navigation={navigation} />
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Leaderboard</Text>
          {filter === "Regional" && currentRegion ? (
            <Text style={styles.regionLabel}>{currentRegion}</Text>
          ) : null}
          <ScrollView style={styles.list}>
            {displayed.map((u, i) => {
              const isCurrent = u.UserID === CURRENT_USER_ID;
              return (
                <View
                  key={u.UserID ?? i}
                  style={[styles.item, isCurrent && styles.currentItem]}
                >
                  <Text
                    style={[
                      styles.itemText,
                      isCurrent && styles.currentItemText,
                    ]}
                  >
                    {i + 1}) {u.Username} {isCurrent ? "(You)" : ""} -{" "}
                    {u.CurrentPoints ?? 0}
                  </Text>
                </View>
              );
            })}
          </ScrollView>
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
    backgroundColor: "#d3d3d3",
    padding: 18,
    borderRadius: 4,
    marginBottom: 20,
    height: 440,
  },
  title: {
    fontSize: 30,
    color: "#fff",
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
  placeholderItemText: {
    color: "rgba(255,255,255,0.5)",
  },
  regionLabel: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 8,
  },
  toggleCard: {
    width: "100%",
    backgroundColor: "#d3d3d3",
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
    backgroundColor: "#bfbfbf",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 6,
  },
  toggleTextActive: {
    fontWeight: "700",
  },
  toggleText: {
    color: "#fff",
    fontSize: 20,
  },
});

export default LeaderboardScreen;
