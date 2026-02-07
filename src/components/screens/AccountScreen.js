import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
} from "react-native";
import Screen from "../layout/Screen";
import users from "../../data/users";
import { determineRank } from "../../data/rank";
import AccountTopNavigationBar from "../UI/AccountTopNavigationBar";
import LevelProgressBar from "../UI/LevelProgressBar";
import theme from "../../styles/theme";

const AccountScreen = ({ navigation }) => {
  // Initialisations ---------------------
  const user = users && users.length ? users[0] : null;
  if (!user) return null;
  const level = Math.floor(user.TotalExperience / 100);
  const progress = (user.TotalExperience % 100) / 100;

  // rank determination moved to src/data/rank.js
  // State -------------------------------
  // Handlers ----------------------------
  // View --------------------------------
  return (
    <Screen>
      <AccountTopNavigationBar navigation={navigation} />
      <View style={styles.container}>
        <View style={styles.avatarWrap}>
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
        </View>

        <View style={styles.profileCard}>
          <Text style={styles.cardTitle}>{user.Username}</Text>
          <Text style={styles.levelLabel}>Level {level}</Text>

          <LevelProgressBar progress={progress} style={{ marginBottom: 12 }} />

          <View style={styles.statsList}>
            <Text style={styles.statRow}>
              Experience: {user.TotalExperience}
            </Text>
            <Text style={styles.statRow}>
              Lifetime points: {user.LifeTimePoints}
            </Text>
            <Text style={styles.statRow}>
              Current points: {user.CurrentPoints}
            </Text>
            <Text style={styles.statRow}>
              Current rank: {determineRank(user.CurrentPoints)}
            </Text>
            <Text style={styles.statRow}>
              Highest rank: {determineRank(user.LifeTimePoints)}
            </Text>
          </View>

          <Pressable style={styles.editButton} onPress={() => {}}>
            <Text style={styles.editButtonText}>Edit</Text>
          </Pressable>
        </View>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  avatarWrap: {
    width: 200,
    height: 200,
    borderRadius: 100,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 15,
    borderColor: "#d3d3d3",
  },
  container: {
    flex: 1,
    alignItems: "center",
    paddingTop: 20,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    resizeMode: "cover",
  },
  avatarPlaceholder: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarInitial: {
    fontSize: 40,
    color: "#000",
    fontWeight: "600",
  },
  profileCard: {
    width: 300,
    backgroundColor: theme.colors.primary,
    padding: 14,
    marginTop: 18,
    borderRadius: 6,
    alignItems: "center",
  },
  cardTitle: {
    fontSize: 20,
    color: "#fff",
    marginBottom: 6,
  },
  levelLabel: {
    color: "#fff",
    fontSize: 16,
    marginBottom: 8,
  },

  statsList: {
    width: "100%",
    marginBottom: 12,
  },
  statRow: {
    color: "#fff",
    fontSize: 14,
    marginBottom: 6,
  },
  editButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 6,
  },
  editButtonText: {
    color: theme.colors.white,
    fontSize: theme.fonts.md,
    fontWeight: "600",
  },
});

export default AccountScreen;
