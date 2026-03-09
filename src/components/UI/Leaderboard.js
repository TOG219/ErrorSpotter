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
              <Text style={[styles.rank, isCurrent && styles.currentRankText]}>
                {i + 1}
              </Text>
              <Text style={[styles.name, isCurrent && styles.currentNameText]}>
                {u.Username}
                {isCurrent ? <Text style={styles.youBadge}> You</Text> : null}
              </Text>
              <Text
                style={[styles.points, isCurrent && styles.currentNameText]}
              >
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
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.inputBackground,
  },
  currentItem: {
    backgroundColor: theme.colors.pageBackground,
    borderRadius: 8,
    borderBottomWidth: 0,
    marginVertical: 2,
  },
  rank: {
    width: 28,
    fontSize: theme.fonts.sm,
    fontWeight: "600",
    color: theme.colors.textMuted,
  },
  name: {
    flex: 1,
    fontSize: theme.fonts.sm,
    fontWeight: "500",
    color: theme.colors.textPrimary,
  },
  points: {
    fontSize: theme.fonts.sm,
    fontWeight: "700",
    color: theme.colors.textPrimary,
  },
  currentRankText: {
    color: theme.colors.brand,
  },
  currentNameText: {
    color: theme.colors.brand,
    fontWeight: "700",
  },
  youBadge: {
    color: theme.colors.textMuted,
    fontWeight: "400",
    fontSize: theme.fonts.xs,
  },
});

export default Leaderboard;
