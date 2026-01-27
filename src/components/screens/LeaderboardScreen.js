import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Screen from "../layout/Screen";
import TopNavigationBar from "../UI/TopNavigationBar";
import users from "../../data/users";

const LeaderboardScreen = ({ navigation }) => {
  // Initialisations ---------------------
  const CURRENT_USER_ID = 1; // TODO: replace with real auth/current-user source

  // State -------------------------------
  // Handlers ----------------------------
  // (toggle handlers will be added later)

  // View --------------------------------
  const sorted = [...users].sort(
    (a, b) => (b.CurrentPoints || 0) - (a.CurrentPoints || 0),
  );
  const top = sorted;

  return (
    <Screen>
      <TopNavigationBar navigation={navigation} />
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Leaderboard</Text>
          <ScrollView style={styles.list}>
            {top.map((u, i) => {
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
          <Pressable style={[styles.toggleButton, styles.toggleActive]}>
            <Text style={styles.toggleText}>Global</Text>
          </Pressable>
          <Pressable style={styles.toggleButton}>
            <Text style={styles.toggleText}>Regional</Text>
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
  },
  title: {
    fontSize: 30,
    color: "#fff",
    marginBottom: 12,
  },
  list: {
    maxHeight: 360,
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
    // visual hint for active option
    opacity: 0.95,
  },
  toggleText: {
    color: "#fff",
    fontSize: 20,
  },
});

export default LeaderboardScreen;
