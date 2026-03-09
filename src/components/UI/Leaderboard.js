import React, { useMemo } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import theme from "../../styles/theme";

const Leaderboard = ({ users = [], currentUser = null }) => {
  const displayed = useMemo(() => {
    return [...users].sort(
      (a, b) => (b.CurrentPoints || 0) - (a.CurrentPoints || 0),
    );
  }, [users]);

  return (
    <View style={styles.container}>
      <ScrollView style={styles.list}>
        {displayed.map((u, i) => {
          const isCurrent = currentUser && u.UserID === currentUser.UserID;
          return (
            <View
              key={u.UserID ?? i}
              style={[styles.item, isCurrent && styles.currentItem]}
            >
              <Text
                style={[styles.itemText, isCurrent && styles.currentItemText]}
              >
                {i + 1}) {u.Username} {isCurrent ? "(You)" : ""} -{" "}
                {u.CurrentPoints ?? 0}
              </Text>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
});

export default Leaderboard;
