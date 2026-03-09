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
  const progress = (user.TotalExperience % 100) / 100; // fraction towards next level

  return (
    <View style={styles.container}>
      <View style={styles.streakBox}>
        <Text style={styles.streakText}>{user.CurrentStreak} day Streak!</Text>
      </View>

      <View style={styles.levelBox}>
        <Text style={styles.levelLabel}>Level {level}</Text>
        <LevelProgressBar progress={progress} />
      </View>

      <View style={styles.avatarWrap}>
        <Pressable onPress={() => navigation.navigate("AccountScreen")}>
          {user.ProfilePicture ? (
            <Image
              source={{ uri: user.ProfilePicture }}
              style={styles.avatar}
            />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarInitial}>
                {user.Username?.charAt(0) || "U"}
              </Text>
            </View>
          )}
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  //TODO update styling to match designs
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    backgroundColor: theme.colors.primary,
  },
  streakBox: {
    backgroundColor: theme.colors.secondary,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 6,
  },
  streakText: {
    color: theme.colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
  levelBox: {
    flex: 1,
    marginHorizontal: 16,
  },
  levelLabel: {
    color: theme.colors.white,
    fontSize: theme.fonts.lg,
    marginBottom: 8,
  },
  progressTrack: {
    height: 18,
    backgroundColor: theme.colors.secondary,
    borderRadius: 6,
    overflow: "hidden",
    flexDirection: "row",
  },
  progressFill: {
    backgroundColor: theme.colors.dark,
  },
  progressEmpty: {
    backgroundColor: theme.colors.light,
  },
  avatarWrap: {
    width: theme.sizes.avatarSize,
    height: theme.sizes.avatarSize,
    borderRadius: theme.sizes.avatarSize / 2,
    alignItems: "center",
    justifyContent: "center",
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
    color: theme.colors.black,
    fontWeight: "700",
  },
});

export default TopNavigationBar;
