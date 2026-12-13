import { useState } from "react";
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import { ApiError } from "./api";
import { useAuth } from "./AuthContext";

/**
 * DEVELOPMENT ONLY sign-in form. Real Apple and Google sign-in will replace it.
 * Typing the same name again signs you back in to the same account.
 */
export function LoginScreen() {
  const { signIn } = useAuth();
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const trimmed = name.trim();

  async function onContinue() {
    if (!trimmed || busy) return;

    setBusy(true);
    setError(null);
    try {
      await signIn({
        provider: "Google",
        externalId: `dev-${trimmed.toLowerCase()}`,
        displayName: trimmed,
      });
    } catch (e) {
      setError(
        e instanceof ApiError
          ? e.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.content}>
        <Text style={styles.title}>SideQuest</Text>
        <Text style={styles.subtitle}>Uncover your world</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Development sign-in</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Your name"
            placeholderTextColor="#7F8FA8"
            maxLength={50}
            autoCapitalize="words"
            autoCorrect={false}
            returnKeyType="go"
            onSubmitEditing={onContinue}
            accessibilityLabel="Your name"
          />

          {error ? (
            <Text style={styles.error} accessibilityRole="alert">
              {error}
            </Text>
          ) : null}

          <Pressable
            style={[styles.button, (!trimmed || busy) && styles.buttonDisabled]}
            onPress={onContinue}
            disabled={!trimmed || busy}
            accessibilityRole="button"
            accessibilityLabel="Continue"
          >
            {busy ? (
              <ActivityIndicator color="#0F1B2D" />
            ) : (
              <Text style={styles.buttonText}>Continue</Text>
            )}
          </Pressable>

          <Text style={styles.note}>
            Development only. Real Apple and Google sign-in comes later.
          </Text>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0F1B2D" },
  content: { flex: 1, justifyContent: "center", padding: 24 },
  title: { color: "#FFFFFF", fontSize: 36, fontWeight: "700" },
  subtitle: { color: "#B8C6DA", fontSize: 16, marginTop: 4, marginBottom: 32 },
  card: { backgroundColor: "#16233A", borderRadius: 16, padding: 20 },
  label: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 12,
  },
  input: {
    backgroundColor: "#0F1B2D",
    borderColor: "#3A4F72",
    borderWidth: 1,
    borderRadius: 12,
    color: "#FFFFFF",
    fontSize: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  error: { color: "#FF8A8A", fontSize: 13, marginTop: 12 },
  button: {
    alignItems: "center",
    backgroundColor: "#F2B84B",
    borderRadius: 28,
    justifyContent: "center",
    marginTop: 16,
    minHeight: 52,
  },
  buttonDisabled: { opacity: 0.5 },
  buttonText: { color: "#0F1B2D", fontSize: 16, fontWeight: "700" },
  note: { color: "#9FB0C8", fontSize: 12, lineHeight: 18, marginTop: 16 },
});
