import React from "react";
import { Image, StyleSheet, Text, View, Pressable } from "react-native";
import users from "../../data/users";
import LevelProgressBar from "./LevelProgressBar";
import theme from "../../styles/theme";

const TopNavigationBar = ({ navigation }) => {
  // Initialisations ---------------------
  const user = users && users.length ? users[0] : null;
  if (!user) return null;

  // State -------------------------------

  // Handlers ----------------------------

  // View --------------------------------
  const level = Math.floor(user.TotalExperience / 100);
  const progress = (user.TotalExperience % 100) / 100;

  return (
    <View style={styles.container}>
      {/* Streak badge */}
      <View style={styles.streakBox}>
        <Text style={styles.streakText}>
          🔥 {user.CurrentStreak} day Streak!
        </Text>
      </View>

      {/* Level + progress */}
      <View style={styles.levelBox}>
        <Text style={styles.levelLabel}>Level {level}</Text>
        <LevelProgressBar progress={progress} />
      </View>

      {/* Avatar */}
      <Pressable
        style={styles.avatarWrap}
        onPress={() => navigation.navigate("AccountScreen")}
      >
        {user.ProfilePicture ? (
          <Image source={{ uri: user.ProfilePicture }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarInitial}>
              {user.Username?.charAt(0) || "U"}
            </Text>
          </View>
        )}
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: theme.colors.pageBackground,
  },
  streakBox: {
    backgroundColor: theme.colors.inputBackground,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  streakText: {
    color: theme.colors.textPrimary,
    fontSize: theme.fonts.sm,
    fontWeight: "600",
  },
  levelBox: {
    flex: 1,
    marginHorizontal: 14,
  },
  levelLabel: {
    color: theme.colors.textPrimary,
    fontSize: theme.fonts.sm,
    fontWeight: "600",
    marginBottom: 6,
  },
  avatarWrap: {
    width: theme.sizes.avatarSize,
    height: theme.sizes.avatarSize,
    borderRadius: theme.sizes.avatarSize / 2,
    overflow: "hidden",
  },
  avatar: {
    width: theme.sizes.avatarSize,
    height: theme.sizes.avatarSize,
    borderRadius: theme.sizes.avatarSize / 2,
  },
  avatarPlaceholder: {
    width: theme.sizes.avatarSize,
    height: theme.sizes.avatarSize,
    borderRadius: theme.sizes.avatarSize / 2,
    backgroundColor: theme.colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarInitial: {
    fontSize: 20,
    color: theme.colors.textPrimary,
    fontWeight: "700",
  },
});

export default TopNavigationBar;
