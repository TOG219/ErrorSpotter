import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  Modal,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Screen from "../layout/Screen";
import { useUser } from "../../context/UserContext";
import theme from "../../styles/theme";

const EditProfileScreen = ({ navigation }) => {
  // Initialisations ---------------------
  const { currentUser: user, updateProfile } = useUser();

  // State -------------------------------
  const [username, setUsername] = useState(user?.Username || "");
  const [region, setRegion] = useState(user?.Region || "");
  const [regionPickerOpen, setRegionPickerOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Helpers -----------------------------
  const hasChanges = username.trim() !== (user?.Username || "").trim() || region !== (user?.Region || "");

  // Handlers ----------------------------
  const handleSave = async () => {
    setErrorMessage("");
    const trimmed = username.trim();

    if (!trimmed) {
      setErrorMessage("Username cannot be empty.");
      return;
    }
    if (trimmed.length < 2) {
      setErrorMessage("Username must be at least 2 characters.");
      return;
    }
    if (trimmed.length > 30) {
      setErrorMessage("Username must be 30 characters or fewer.");
      return;
    }

    setLoading(true);
    const error = await updateProfile({ Username: trimmed, Region: region });
    setLoading(false);

    if (error) {
      setErrorMessage(error);
    } else {
      Alert.alert("Success", "Profile updated!", [
        { text: "OK", onPress: () => navigation.goBack() },
      ]);
    }
  };

  const handleDiscard = () => {
    if (hasChanges) {
      Alert.alert("Discard changes?", "Your unsaved changes will be lost.", [
        { text: "Keep editing", style: "cancel" },
        { text: "Discard", style: "destructive", onPress: () => navigation.goBack() },
      ]);
    } else {
      navigation.goBack();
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
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          {/* Avatar preview */}
          <View style={styles.avatarOuter}>
            <LinearGradient
              colors={[theme.colors.brandGradientStart, theme.colors.brandGradientEnd]}
              style={styles.avatarCircle}
            >
              <Text style={styles.avatarInitial}>
                {username.trim().charAt(0).toUpperCase() || "U"}
              </Text>
            </LinearGradient>
          </View>

          {/* Form card */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Public Info</Text>

            {/* Username */}
            <Text style={styles.label}>Username</Text>
            <TextInput
              style={styles.input}
              value={username}
              onChangeText={(v) => {
                setUsername(v);
                setErrorMessage("");
              }}
              placeholder="Your display name"
              placeholderTextColor={theme.colors.textMuted}
              autoCapitalize="none"
              autoCorrect={false}
              maxLength={30}
              editable={!loading}
            />
            <Text style={styles.characterCount}>{username.length} / 30</Text>

            {/* Region */}
            <Text style={styles.label}>Region</Text>
            <Pressable 
              style={[styles.input, { justifyContent: 'center' }]} 
              onPress={() => setRegionPickerOpen(true)}
              disabled={loading}
            >
              <Text style={{ color: region ? theme.colors.textPrimary : theme.colors.textMuted, fontSize: 15 }}>
                {region || "Select your region"}
              </Text>
            </Pressable>

            <Modal visible={regionPickerOpen} transparent animationType="fade">
              <Pressable style={styles.modalOverlay} onPress={() => setRegionPickerOpen(false)}>
                <View style={styles.modalContent}>
                  <Text style={styles.modalTitle}>Select Region</Text>
                  {["Asia", "Africa", "North America", "South America", "Europe", "Australia"].map((r) => (
                    <Pressable
                      key={r}
                      style={styles.modalOption}
                      onPress={() => {
                        setRegion(r);
                        setRegionPickerOpen(false);
                        setErrorMessage("");
                      }}
                    >
                      <Text style={[styles.modalOptionText, region === r && styles.modalOptionSelected]}>{r}</Text>
                    </Pressable>
                  ))}
                  <Pressable style={styles.modalCancel} onPress={() => setRegionPickerOpen(false)}>
                    <Text style={styles.modalCancelText}>Cancel</Text>
                  </Pressable>
                </View>
              </Pressable>
            </Modal>

            {/* Error banner */}
            {errorMessage ? (
              <View style={styles.errorBanner}>
                <Text style={styles.errorText}>⚠️ {errorMessage}</Text>
              </View>
            ) : null}
          </View>

          {/* Save button */}
          <Pressable
            onPress={handleSave}
            disabled={loading || !hasChanges}
            style={({ pressed }) => [
              { opacity: loading || !hasChanges ? 0.5 : pressed ? 0.85 : 1 },
            ]}
          >
            <LinearGradient
              colors={[theme.colors.brandGradientStart, theme.colors.brandGradientEnd]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.saveButton}
            >
              <Text style={styles.saveButtonText}>
                {loading ? "Saving…" : "💾 Save Changes"}
              </Text>
            </LinearGradient>
          </Pressable>

          {/* Cancel / Discard */}
          <Pressable onPress={handleDiscard} style={styles.cancelButton}>
            <Text style={styles.cancelText}>Cancel</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    alignItems: "center",
  },
  avatarOuter: {
    marginBottom: 24,
    borderRadius: 80,
    padding: 4,
    backgroundColor: theme.colors.brandGradientStart,
  },
  avatarCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarInitial: {
    fontSize: 36,
    color: theme.colors.white,
    fontWeight: "800",
  },
  card: {
    width: "100%",
    backgroundColor: theme.colors.cardBackground,
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: theme.fonts.sm,
    fontWeight: "700",
    color: theme.colors.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 16,
  },
  label: {
    fontSize: theme.fonts.sm,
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
    marginBottom: 4,
  },
  characterCount: {
    fontSize: theme.fonts.xs,
    color: theme.colors.textMuted,
    textAlign: "right",
    marginBottom: 4,
  },
  errorBanner: {
    backgroundColor: "#FEE2E2",
    borderRadius: 10,
    padding: 12,
    marginTop: 8,
  },
  errorText: {
    color: "#B91C1C",
    fontSize: theme.fonts.sm,
    fontWeight: "600",
  },
  saveButton: {
    width: 280,
    height: 52,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  saveButtonText: {
    color: theme.colors.white,
    fontSize: theme.fonts.md,
    fontWeight: "700",
  },
  cancelButton: {
    paddingVertical: 12,
  },
  cancelText: {
    color: theme.colors.textMuted,
    fontSize: theme.fonts.md,
    fontWeight: "600",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: theme.colors.cardBackground,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: Platform.OS === "ios" ? 40 : 20,
  },
  modalTitle: {
    fontSize: theme.fonts.md,
    fontWeight: "700",
    color: theme.colors.textPrimary,
    marginBottom: 16,
    textAlign: "center",
  },
  modalOption: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.borderLight || "#E5E7EB",
    alignItems: "center",
  },
  modalOptionText: {
    fontSize: 16,
    color: theme.colors.textPrimary,
  },
  modalOptionSelected: {
    color: theme.colors.brandGradientStart,
    fontWeight: "700",
  },
  modalCancel: {
    marginTop: 16,
    paddingVertical: 16,
    alignItems: "center",
    backgroundColor: theme.colors.inputBackground,
    borderRadius: 12,
  },
  modalCancelText: {
    fontSize: 16,
    fontWeight: "600",
    color: theme.colors.textMuted,
  },
});

export default EditProfileScreen;
