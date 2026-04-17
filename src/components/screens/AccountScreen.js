import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Screen from "../layout/Screen";
import { useUser } from "../../context/UserContext";
import { determineRank } from "../../data/rank";
import AccountTopNavigationBar from "../UI/AccountTopNavigationBar";
import LevelProgressBar from "../UI/LevelProgressBar";
import theme from "../../styles/theme";
import { supabase } from "../../../utils/supabase";

const AccountScreen = ({ navigation }) => {
  // Initialisations ---------------------
  const { currentUser: user } = useUser();
  if (!user) return null;
  const level = Math.floor(user.TotalExperience / 100);
  const xpForNext = (level + 1) * 100;
  const progress = (user.TotalExperience % 100) / 100;
  const currentRank = determineRank(user.CurrentPoints);
  const highestRank = determineRank(user.TotalExperience);
  // State -------------------------------
  // Handlers ----------------------------
  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Failed to sign out:", error.message);
      return;
    }
    navigation.replace("LogInScreen");
  };
  // View --------------------------------
  return (
    <Screen>
      <AccountTopNavigationBar navigation={navigation} />
      <ScrollView contentContainerStyle={styles.container}>
        {/* Avatar */}
        <View style={styles.avatarOuter}>
          <LinearGradient
            colors={[
              theme.colors.brandGradientStart,
              theme.colors.brandGradientEnd,
            ]}
            style={styles.avatarCircle}
          >
            {user.ProfilePicture ? (
              <Image
                source={{ uri: user.ProfilePicture }}
                style={styles.avatarImage}
              />
            ) : (
              <Text style={styles.avatarInitial}>
                {user.Username?.charAt(0) || "U"}
              </Text>
            )}
          </LinearGradient>
        </View>

        {/* Name */}
        <Text style={styles.username}>{user.Username}</Text>

        {/* Level + progress */}
        <View style={styles.levelRow}>
          <Text style={styles.levelLabel}>Level {level}</Text>
          <Text style={styles.xpLabel}>
            {user.TotalExperience} / {xpForNext} XP
          </Text>
        </View>
        <LevelProgressBar progress={progress} style={styles.progressBar} />

        {/* Stats grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Experience</Text>
            <Text style={[styles.statValue, { color: theme.colors.brand }]}>
              {user.TotalExperience}
            </Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Lifetime points</Text>
            <Text style={[styles.statValue, { color: theme.colors.brand }]}>
              {user.CurrentPoints}
            </Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Current points</Text>
            <Text style={[styles.statValue, { color: theme.colors.easyStart }]}>
              {user.CurrentPoints}
            </Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Current rank</Text>
            <Text
              style={[styles.statValue, { color: theme.colors.mediumStart }]}
            >
              {currentRank}
            </Text>
          </View>
        </View>

        {/* Streak card */}
        <View style={[styles.highestRankCard, { flexDirection: "row", alignItems: "center", justifyContent: "space-between" }]}>
          <View>
            <Text style={styles.statLabel}>Current Streak</Text>
            {user.IsOnStreak ? (
              <Text style={[styles.statValue, { color: theme.colors.hardStart || "#f97316" }]}>
                🔥 {user.CurrentStreak} {user.CurrentStreak === 1 ? "day" : "days"}
              </Text>
            ) : (
              <Text style={[styles.statValue, { color: theme.colors.textMuted, fontSize: 16 }]}>
                No Streak!
              </Text>
            )}
          </View>
          <View style={{ alignItems: "flex-end" }}>
            <Text style={styles.statLabel}>Longest Streak</Text>
            <Text style={[styles.statValue, { color: theme.colors.brand, fontSize: 18 }]}>
              🏅 {user.LongestStreak || 0} {(user.LongestStreak || 0) === 1 ? "day" : "days"}
            </Text>
          </View>
        </View>

        {/* Highest rank */}
        <View style={styles.highestRankCard}>
          <Text style={styles.statLabel}>Highest rank</Text>
          <Text
            style={[
              styles.statValue,
              { color: theme.colors.brandGradientStart },
            ]}
          >
            {highestRank}
          </Text>
        </View>

        {/* Edit profile button */}
        <Pressable onPress={() => navigation.navigate("EditProfileScreen")}>
          <LinearGradient
            colors={[
              theme.colors.brandGradientStart,
              theme.colors.brandGradientEnd,
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.editButton}
          >
            <Text style={styles.editButtonText}>✏️ Edit Profile</Text>
          </LinearGradient>
        </Pressable>

        {/* Sign Out Button */}
        <Pressable 
          onPress={handleSignOut}
          style={{ marginTop: 12, paddingVertical: 12 }}
        >
          <Text style={{ color: theme.colors.error || "red", fontWeight: "700", fontSize: 16 }}>Sign Out</Text>
        </Pressable>
      </ScrollView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingBottom: 30,
    alignItems: "center",
  },
  avatarOuter: {
    marginTop: 8,
    marginBottom: 16,
    borderRadius: 80,
    padding: 4,
    backgroundColor: theme.colors.brandGradientStart,
  },
  avatarCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  avatarInitial: {
    fontSize: 40,
    color: theme.colors.white,
    fontWeight: "700",
  },
  username: {
    fontSize: 22,
    fontWeight: "800",
    color: theme.colors.textPrimary,
    marginBottom: 16,
  },
  levelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 8,
  },
  levelLabel: {
    fontSize: theme.fonts.sm,
    fontWeight: "700",
    color: theme.colors.textPrimary,
  },
  xpLabel: {
    fontSize: theme.fonts.sm,
    color: theme.colors.textMuted,
  },
  progressBar: {
    width: "100%",
    marginBottom: 20,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    width: "100%",
    marginBottom: 12,
  },
  statCard: {
    flex: 1,
    minWidth: "45%",
    backgroundColor: theme.colors.white,
    borderRadius: 14,
    padding: 16,
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  highestRankCard: {
    width: "100%",
    backgroundColor: theme.colors.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  statLabel: {
    fontSize: theme.fonts.xs,
    color: theme.colors.textMuted,
    marginBottom: 6,
  },
  statValue: {
    fontSize: 22,
    fontWeight: "700",
  },
  editButton: {
    width: 280,
    height: 52,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  editButtonText: {
    color: theme.colors.white,
    fontSize: theme.fonts.md,
    fontWeight: "700",
  },
});

export default AccountScreen;
