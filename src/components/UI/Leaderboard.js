import React, { useMemo } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import theme from "../../styles/theme";

const RANK_ICONS = ["🥇", "🥈", "🥉"];
const RANK_BG = [
  theme.colors.rankBg1,
  theme.colors.rankBg2,
  theme.colors.rankBg3,
];

const Leaderboard = ({
  users = [],
  currentUser = null,
  filter = "Global",
  region = null,
}) => {
  const currentRegion = region ?? currentUser?.Region;
  const displayed = useMemo(() => {
    const sorted = [...users].sort(
      (a, b) => (b.CurrentPoints || 0) - (a.CurrentPoints || 0),
    );
    if (filter === "Global") return sorted;
    if (!currentRegion) return sorted;
    return sorted.filter((u) => u.Region === currentRegion);
  }, [users, filter, currentRegion]);

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.list}
        contentContainerStyle={styles.listContent}
        nestedScrollEnabled
      >
        {displayed.map((u, i) => {
          const isCurrent = currentUser && u.UserID === currentUser.UserID;
          const top3 = i < 3;
          return (
            <View
              key={u.UserID ?? i}
              style={[
                styles.item,
                top3 && styles.top3Item,
                top3 && { backgroundColor: RANK_BG[i] },
                isCurrent && styles.currentItem,
              ]}
            >
              {top3 ? (
                <Text style={styles.rankIcon}>{RANK_ICONS[i]}</Text>
              ) : (
                <Text
                  style={[styles.rank, isCurrent && styles.currentRankText]}
                >
                  {i + 1}
                </Text>
              )}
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
    // allow the component to size based on content or parent constraints
    width: "100%",
  },
  list: {
    // constrain height when embedded in cards
    maxHeight: 420,
  },
  listContent: {
    paddingBottom: 8,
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
  rankIcon: {
    width: 28,
    fontSize: 18,
    marginRight: 6,
  },
  top3Item: {
    borderRadius: 8,
    marginVertical: 6,
    borderBottomWidth: 0,
    paddingVertical: 12,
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
