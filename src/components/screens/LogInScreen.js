import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
  Alert,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import theme from "../../styles/theme";
import { supabase } from "../../../utils/supabase";
import { useUser } from "../../context/UserContext";
import { useEffect } from "react";
import Screen from "../layout/Screen";

const LogInScreen = ({ navigation }) => {
  // State -------------------------------
  const { currentUser } = useUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [pendingEmailConfirmation, setPendingEmailConfirmation] =
    useState(false);

  useEffect(() => {
    // Don't auto-redirect if the user just signed up and needs to confirm their email.
    if (currentUser && !pendingEmailConfirmation) {
      navigation.replace("HomeScreen");
    }
  }, [currentUser, pendingEmailConfirmation, navigation]);

  // Handlers ----------------------------
  const handleAuth = async (isSignup) => {
    setErrorMessage("");
    if (!email || !password) {
      setErrorMessage("Please enter an email and password.");
      return;
    }

    setLoading(true);
    let result;
    if (isSignup) {
      const emailRedirectTo =
        process.env.EXPO_PUBLIC_SUPABASE_EMAIL_REDIRECT_TO ||
        process.env.EXPO_PUBLIC_SITE_URL ||
        (typeof window !== "undefined" && window.location
          ? window.location.origin
          : undefined);

      result = await supabase.auth.signUp({
        email,
        password,
        options: {
          ...(emailRedirectTo ? { emailRedirectTo } : {}),
        },
      });
    } else {
      result = await supabase.auth.signInWithPassword({ email, password });
    }

    setLoading(false);

    if (result.error) {
      setErrorMessage(result.error.message);
    } else {
      if (isSignup && !result.data?.session) {
        // Email confirmation is required — block the auto-redirect useEffect.
        setPendingEmailConfirmation(true);
        setErrorMessage(
          "Account created! Please check your email to confirm before logging in.",
        );
        return;
      }

      navigation.navigate("HomeScreen");
    }
  };

  // View --------------------------------
  return (
    <Screen>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.page}
          keyboardShouldPersistTaps="handled"
        >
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
          <Text style={styles.tagline}>
            Spot the errors, level up your skills
          </Text>

          {/* Form card */}
          <View style={styles.card}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor={theme.colors.textMuted}
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              editable={!loading}
            />

            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor={theme.colors.textMuted}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              editable={!loading}
            />

            {errorMessage ? (
              <Text
                style={{
                  color: theme.colors.error || "red",
                  marginBottom: 16,
                  fontWeight: "600",
                  textAlign: "center",
                }}
              >
                {errorMessage}
              </Text>
            ) : null}

            <Pressable onPress={() => handleAuth(false)} disabled={loading}>
              <LinearGradient
                colors={[
                  theme.colors.brandGradientStart,
                  theme.colors.brandGradientEnd,
                ]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.button}
              >
                <Text style={styles.buttonText}>
                  {loading ? "Loading..." : "Log In"}
                </Text>
              </LinearGradient>
            </Pressable>

            <Pressable
              onPress={() => handleAuth(true)}
              disabled={loading}
              style={{ marginTop: 12, alignItems: "center" }}
            >
              <Text style={{ color: theme.colors.brand, fontWeight: "600" }}>
                New here? Sign Up
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  page: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingVertical: 20,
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
