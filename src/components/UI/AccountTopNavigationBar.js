import React from "react";
import { Image, StyleSheet, Text, View, Pressable } from "react-native";
import users from "../../data/users";
import theme from "../../styles/theme";

const AccountTopNavigationBar = ({ navigation }) => {
  // Initialisations ---------------------
  const user = users && users.length ? users[0] : null;
  if (!user) return null;

  // State -------------------------------

  // Handlers ----------------------------

  // View --------------------------------

  //Leave Streak counter here or replace?
  return (
    <View style={styles.container}>
      <View style={styles.streakBox}>
        <Text style={styles.streakText}>{user.CurrentStreak} day Streak!</Text>
      </View>

      <View style={styles.signoutBox}>
        <Pressable onPress={() => navigation.navigate("LogInScreen")}>
          <Text style={styles.signoutText}>Sign out</Text>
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
  signoutBox: {
    backgroundColor: theme.colors.secondary,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 6,
  },
  streakText: {
    color: theme.colors.white,
    fontSize: theme.fonts.lg,
    fontWeight: "600",
  },
  signoutText: {
    color: theme.colors.white,
    fontSize: theme.fonts.lg,
    fontWeight: "600",
  },
});

export default AccountTopNavigationBar;
