import { StyleSheet, Text, TextInput, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import theme from "../../styles/theme";

const LogInScreen = () => {
  // Initialisations ---------------------
  // State -------------------------------
  // Handlers ----------------------------
  // View --------------------------------
  return (
    <View style={styles.page}>
      {/* Logo */}
      <View style={styles.logoWrap}>
        <LinearGradient
          colors={[
            theme.colors.brandGradientStart,
            theme.colors.brandGradientEnd,
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.logoBox}
        >
          <Text style={styles.logoText}>{"</>"}</Text>
        </LinearGradient>
      </View>

      {/* Title */}
      <Text style={styles.appName}>ErrSpotter</Text>
      <Text style={styles.tagline}>Spot the errors, level up your skills</Text>

      {/* Form card */}
      <View style={styles.card}>
        <Text style={styles.label}>Username</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your username"
          placeholderTextColor={theme.colors.textMuted}
          autoCapitalize="none"
          editable={false}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your password"
          placeholderTextColor={theme.colors.textMuted}
          secureTextEntry
          editable={false}
        />

        <LinearGradient
          colors={[
            theme.colors.brandGradientStart,
            theme.colors.brandGradientEnd,
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Log in / Sign up</Text>
        </LinearGradient>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: theme.colors.pageBackground,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: theme.colors.black,
  },
  logoWrap: {
    marginBottom: 20,
  },
  logoBox: {
    width: 80,
    height: 80,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    color: theme.colors.white,
    fontSize: 28,
    fontWeight: "700",
  },
  appName: {
    fontSize: 32,
    fontWeight: "800",
    color: theme.colors.brand,
    marginBottom: 8,
  },
  tagline: {
    fontSize: 14,
    color: theme.colors.textMuted,
    marginBottom: 40,
  },
  card: {
    width: "100%",
    backgroundColor: theme.colors.cardBackground,
    borderRadius: 20,
    padding: 24,
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.textPrimary,
    marginBottom: 8,
  },
  input: {
    width: "100%",
    height: 52,
    backgroundColor: theme.colors.inputBackground,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 15,
    color: theme.colors.textPrimary,
    marginBottom: 20,
  },
  button: {
    width: "100%",
    height: 56,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  buttonText: {
    color: theme.colors.white,
    fontSize: 16,
    fontWeight: "700",
  },
});

export default LogInScreen;
