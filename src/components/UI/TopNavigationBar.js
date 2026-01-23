import React from "react";
import { Image, StyleSheet, Text, View, Pressable } from "react-native";
import users from "../../data/users";

const TopNavigationBar = ({ navigation }) => {
  // Initialisations ---------------------
  const user = users && users.length ? users[0] : null;
  if (!user) return null;

  // State -------------------------------

  // Handlers ----------------------------
  const getDynamicStyles = (progress) => ({
    progressFill: {
      flex: progress,
    },
    progressEmpty: {
      flex: 1 - progress,
    },
  });

  // View --------------------------------
  const level = Math.floor(user.TotalExperience / 100);
  const progress = (user.TotalExperience % 100) / 100; // fraction towards next level
  const dyn = getDynamicStyles(progress);

  return (
    <View style={styles.container}>
      <View style={styles.streakBox}>
        <Text style={styles.streakText}>{user.CurrentStreak} day Streak!</Text>
      </View>

      <View style={styles.levelBox}>
        <Text style={styles.levelLabel}>Level {level}</Text>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, dyn.progressFill]} />
          <View style={[styles.progressEmpty, dyn.progressEmpty]} />
        </View>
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
    backgroundColor: "#d3d3d3",
  },
  streakBox: {
    backgroundColor: "#bfbfbf",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 6,
  },
  streakText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  levelBox: {
    flex: 1,
    marginHorizontal: 16,
  },
  levelLabel: {
    color: "#fff",
    fontSize: 18,
    marginBottom: 8,
  },
  progressTrack: {
    height: 18,
    backgroundColor: "#bfbfbf",
    borderRadius: 6,
    overflow: "hidden",
    flexDirection: "row",
  },
  progressFill: {
    backgroundColor: "#4a4a4a",
  },
  progressEmpty: {
    backgroundColor: "#e6e6e6",
  },
  avatarWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  avatarPlaceholder: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarInitial: {
    fontSize: 20,
    color: "#000",
    fontWeight: "700",
  },
});

export default TopNavigationBar;
