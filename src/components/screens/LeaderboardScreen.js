import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import React, { useState, useMemo } from "react";
import Screen from "../layout/Screen";
import TopNavigationBar from "../UI/TopNavigationBar";
import theme from "../../styles/theme";
import { useUser } from "../../context/UserContext";

const RANK_ICONS = ["🥇", "🥈", "🥉"];
const RANK_BG = [
  theme.colors.rankBg1,
  theme.colors.rankBg2,
  theme.colors.rankBg3,
];

const LeaderboardScreen = ({ navigation }) => {
  // Initialisations ---------------------
  const { users, currentUser } = useUser();
  // State -------------------------------
  const [filter, setFilter] = useState("Global");

  // Handlers ----------------------------
  const currentRegion = currentUser?.Region;

  const displayedUsers = useMemo(() => {
    const sorted = [...(users || [])].sort(
      (a, b) => (b.CurrentPoints || 0) - (a.CurrentPoints || 0),
    );
    if (filter === "Global") return sorted;
    if (!currentRegion) return sorted;
    return sorted.filter((u) => u.Region === currentRegion);
  }, [users, filter, currentRegion]);

  // View --------------------------------
  return (
    <Screen>
      <TopNavigationBar navigation={navigation} />
      <ScrollView contentContainerStyle={styles.container}>
        {/* Card */}
        <View style={styles.card}>
          {/* Header */}
          <View style={styles.cardHeader}>
            <Text style={styles.cardHeaderIcon}>🏆</Text>
            <Text style={styles.cardHeaderTitle}>Leaderboard</Text>
          </View>

          {/* Toggle */}
          <View style={styles.toggleRow}>
            <Pressable
              style={[
                styles.toggleBtn,
                filter === "Global" && styles.toggleBtnActive,
              ]}
              onPress={() => setFilter("Global")}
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
              style={[
                styles.toggleBtn,
                filter === "Regional" && styles.toggleBtnActive,
              ]}
              onPress={() => setFilter("Regional")}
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

          {/* Rows */}
          {displayedUsers.map((u, i) => {
            const isCurrent = currentUser && u.UserID === currentUser.UserID;
            const isTop3 = i < 3;
            return (
              <View
                key={u.UserID ?? i}
                style={[
                  styles.row,
                  isTop3 && { backgroundColor: RANK_BG[i] },
                  isCurrent && styles.currentRow,
                ]}
              >
                {isTop3 ? (
                  <Text style={styles.rankIcon}>{RANK_ICONS[i]}</Text>
                ) : (
                  <Text style={styles.rankNumber}>{i + 1}</Text>
                )}
                <Text style={[styles.rowName, isCurrent && styles.currentText]}>
                  {u.Username}
                </Text>
                {isCurrent && (
                  <View style={styles.youBadge}>
                    <Text style={styles.youBadgeText}>You</Text>
                  </View>
                )}
                <Text
                  style={[styles.rowPoints, isCurrent && styles.currentText]}
                >
                  {u.CurrentPoints ?? 0}
                </Text>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  card: {
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    padding: 16,
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  cardHeaderIcon: {
    fontSize: 22,
    marginRight: 8,
  },
  cardHeaderTitle: {
    fontSize: theme.fonts.lg,
    fontWeight: "700",
    color: theme.colors.textPrimary,
  },
  toggleRow: {
    flexDirection: "row",
    backgroundColor: theme.colors.inputBackground,
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 10,
  },
  toggleBtnActive: {
    backgroundColor: theme.colors.white,
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  toggleText: {
    fontSize: theme.fonts.sm,
    fontWeight: "600",
    color: theme.colors.textMuted,
  },
  toggleTextActive: {
    color: theme.colors.textPrimary,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 10,
    marginBottom: 4,
  },
  currentRow: {
    backgroundColor: theme.colors.pageBackground,
  },
  rankIcon: {
    width: 36,
    fontSize: 20,
    textAlign: "center",
  },
  rankNumber: {
    width: 36,
    fontSize: theme.fonts.sm,
    fontWeight: "600",
    color: theme.colors.textMuted,
    textAlign: "center",
  },
  rowName: {
    flex: 1,
    fontSize: theme.fonts.sm,
    fontWeight: "500",
    color: theme.colors.textPrimary,
  },
  rowPoints: {
    fontSize: theme.fonts.sm,
    fontWeight: "700",
    color: theme.colors.textPrimary,
  },
  currentText: {
    color: theme.colors.brand,
    fontWeight: "700",
  },
  youBadge: {
    backgroundColor: theme.colors.inputBackground,
    borderRadius: 20,
    paddingVertical: 2,
    paddingHorizontal: 8,
    marginRight: 8,
  },
  youBadgeText: {
    fontSize: theme.fonts.xs,
    color: theme.colors.textMuted,
  },
});

export default LeaderboardScreen;
