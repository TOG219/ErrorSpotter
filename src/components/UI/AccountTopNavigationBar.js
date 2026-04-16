import React from "react";
import { StyleSheet, Text, View, Pressable } from "react-native";
import theme from "../../styles/theme";
import { supabase } from "../../../utils/supabase";

const AccountTopNavigationBar = ({ navigation }) => {
  // Initialisations ---------------------
  // State -------------------------------
  // Handlers ----------------------------
  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigation.reset({
      index: 0,
      routes: [{ name: "LogInScreen" }],
    });
  };
  // View --------------------------------
  return (
    <View style={styles.container}>
      <Pressable
        style={styles.signoutButton}
        onPress={handleSignOut}
      >
        <Text style={styles.signoutText}>↪ Sign out</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 4,
  },
  signoutButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.colors.muted,
    backgroundColor: theme.colors.white,
  },
  signoutText: {
    color: theme.colors.textPrimary,
    fontSize: theme.fonts.sm,
    fontWeight: "600",
  },
});

export default AccountTopNavigationBar;
