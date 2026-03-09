import React from "react";
import { Image, StyleSheet, Text, View, Pressable } from "react-native";
import { useUser } from "../../context/UserContext";
import LevelProgressBar from "./LevelProgressBar";
import theme from "../../styles/theme";

const TopNavigationBar = ({ navigation }) => {
  // Initialisations ---------------------
  const { currentUser: user } = useUser(); // Get current user from context
  if (!user) return null;

  // View --------------------------------
  const level = Math.floor(user.TotalExperience / 100);
  const progress = (user.TotalExperience % 100) / 100;

  return (
    <View style={styles.cardWrap}>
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
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "transparent",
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
    borderWidth: 6,
    borderColor: theme.colors.inputBackground,
  },
  avatarInitial: {
    fontSize: 20,
    color: theme.colors.textPrimary,
    fontWeight: "700",
  },
  cardWrap: {
    marginHorizontal: 12,
    marginVertical: 8,
    backgroundColor: theme.colors.white,
    borderRadius: 14,
    paddingVertical: 8,
    paddingHorizontal: 12,
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
});

export default TopNavigationBar;
