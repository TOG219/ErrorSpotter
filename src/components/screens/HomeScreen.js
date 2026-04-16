import React, { useEffect } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Screen from "../layout/Screen";
import TopNavigationBar from "../UI/TopNavigationBar";
import { useUser } from "../../context/UserContext";
import { determineRank } from "../../data/rank";
import { supabase } from "../../../utils/supabase";
import theme from "../../styles/theme";

const HomeScreen = ({ navigation }) => {
  // Initialisations ---------------------
  const { currentUser: user, authLoading } = useUser();
  const currentRank = user ? determineRank(user.CurrentPoints) : "";
  
  useEffect(() => {
    // Only redirect if we are strictly finished loading, have no user,
    // AND HomeScreen is the currently focused screen (not buried under AwardScreen etc.)
    if (!authLoading && !user && navigation.isFocused()) {
      navigation.replace("LogInScreen");
    }
  }, [user, navigation, authLoading]);

  // If still fetching from DB via context, show elegant loading UI forever until it resolves
  if (authLoading || !user) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.colors.pageBackground, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ color: theme.colors.textMuted, fontSize: 18, fontWeight: "600" }}>Authenticating...</Text>
      </View>
    );
  }

  // State -------------------------------
  // Handlers ----------------------------
  const selectDifficulty = async (difficulty) => {
    const { data: found, error } = await supabase
      .from("challenge")
      .select("*")
      .ilike("Difficulty", difficulty);

    if (error || !found || found.length === 0) {
      Alert.alert(`No code challenge of ${difficulty} difficulty was found!`);
      return;
    }

    const selected = found[Math.floor(Math.random() * found.length)];
    navigation.navigate("ChallengeScreen", { challenge: selected });
  };

  // View --------------------------------
  return (
    <Screen>
      <TopNavigationBar navigation={navigation} />
      <ScrollView contentContainerStyle={styles.container}>
        {/* Difficulty card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Choose Difficulty</Text>
          <Text style={styles.cardSubtitle}>Select your challenge level</Text>

          <Pressable onPress={() => selectDifficulty("Easy")}>
            <LinearGradient
              colors={[theme.colors.easyStart, theme.colors.easyEnd]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.diffButton}
            >
              <Text style={styles.diffText}>Easy (Beginner)</Text>
            </LinearGradient>
          </Pressable>

          <Pressable onPress={() => selectDifficulty("Medium")}>
            <LinearGradient
              colors={[theme.colors.mediumStart, theme.colors.mediumEnd]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.diffButton}
            >
              <Text style={styles.diffText}>Medium</Text>
            </LinearGradient>
          </Pressable>

          <Pressable onPress={() => selectDifficulty("Hard")}>
            <LinearGradient
              colors={[theme.colors.hardStart, theme.colors.hardEnd]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.diffButton}
            >
              <Text style={styles.diffText}>Hard</Text>
            </LinearGradient>
          </Pressable>
        </View>

        {/* Bottom row */}
        <View style={styles.bottomRow}>
          <Pressable
            style={styles.smallCard}
            onPress={() => navigation.navigate("LeaderboardScreen")}
          >
            <Text style={styles.smallCardIcon}>🏆</Text>
            <Text style={styles.smallCardLabel}>Leaderboard</Text>
          </Pressable>

          <View style={styles.smallCard}>
            <Text style={styles.smallCardIcon}>🎖️</Text>
            <Text style={styles.smallCardRank}>{currentRank}</Text>
            <View style={styles.rankBadge}>
              <Text style={styles.rankBadgeText}>Current Rank</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    alignItems: "stretch",
  },
  card: {
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 3,
  },
  cardTitle: {
    fontSize: theme.fonts.lg,
    fontWeight: "700",
    color: theme.colors.textPrimary,
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: theme.fonts.sm,
    color: theme.colors.textMuted,
    marginBottom: 16,
  },
  diffButton: {
    height: 56,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  diffText: {
    color: theme.colors.white,
    fontSize: theme.fonts.md,
    fontWeight: "700",
  },
  bottomRow: {
    flexDirection: "row",
    gap: 12,
  },
  smallCard: {
    flex: 1,
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 3,
  },
  smallCardIcon: {
    fontSize: 30,
    marginBottom: 8,
  },
  smallCardLabel: {
    fontSize: theme.fonts.sm,
    fontWeight: "600",
    color: theme.colors.textPrimary,
  },
  smallCardRank: {
    fontSize: theme.fonts.md,
    fontWeight: "700",
    color: theme.colors.textPrimary,
    marginBottom: 6,
  },
  rankBadge: {
    backgroundColor: theme.colors.inputBackground,
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  rankBadgeText: {
    fontSize: theme.fonts.xs,
    color: theme.colors.textMuted,
  },
});

export default HomeScreen;
