import React, { useState, useContext } from "react";
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  KeyboardAvoidingView, Platform, ActivityIndicator,
} from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function LoginScreen({ navigation }) {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    try { await login(email, password); }
    catch { alert("Login failed. Check your credentials."); }
    finally { setLoading(false); }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoMark}>
          <Text style={styles.logoLetter}>B</Text>
        </View>
        <Text style={styles.appName}>BookMySlot</Text>
        <Text style={styles.tagline}>Your health, your schedule</Text>
      </View>

      {/* Card */}
      <View style={styles.card}>
        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.subtitle}>Sign in to continue</Text>

        {/* Email */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email Address</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="you@example.com"
              placeholderTextColor="#334155"
              keyboardType="email-address"
              autoCapitalize="none"
              onChangeText={setEmail}
              value={email}
            />
          </View>
        </View>

        {/* Password */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Password</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="#334155"
              secureTextEntry={!showPass}
              onChangeText={setPassword}
              value={password}
            />
            <TouchableOpacity onPress={() => setShowPass(!showPass)} style={styles.toggleBtn}>
              <Text style={styles.toggleText}>{showPass ? "Hide" : "Show"}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Button */}
        <TouchableOpacity
          style={[styles.button, loading && { opacity: 0.6 }]}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading
            ? <ActivityIndicator color="#fff" />
            : <Text style={styles.buttonText}>Sign In</Text>}
        </TouchableOpacity>

        {/* Footer */}
        <View style={styles.row}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
            <Text style={styles.link}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: "#080e1a",
    justifyContent: "center", paddingHorizontal: 24,
  },
  header: { alignItems: "center", marginBottom: 36 },
  logoMark: {
    width: 64, height: 64, borderRadius: 20,
    backgroundColor: "#0c2a4a", borderWidth: 1.5, borderColor: "#38bdf8",
    alignItems: "center", justifyContent: "center", marginBottom: 14,
  },
  logoLetter: { fontSize: 30, fontWeight: "900", color: "#38bdf8", letterSpacing: -1 },
  appName: { fontSize: 26, fontWeight: "800", color: "#e2e8f0", letterSpacing: -0.5 },
  tagline: { fontSize: 12, color: "#475569", marginTop: 5, letterSpacing: 0.3 },

  card: {
    backgroundColor: "#0d1625", borderRadius: 24, padding: 28,
    borderWidth: 1, borderColor: "#1a2e4a",
    shadowColor: "#000", shadowOpacity: 0.5, shadowRadius: 24, elevation: 16,
  },
  title: { fontSize: 20, fontWeight: "800", color: "#e2e8f0", marginBottom: 4, letterSpacing: -0.3 },
  subtitle: { fontSize: 13, color: "#475569", marginBottom: 28, letterSpacing: 0.2 },

  inputGroup: { marginBottom: 18 },
  label: {
    fontSize: 11, fontWeight: "700", color: "#475569",
    marginBottom: 8, textTransform: "uppercase", letterSpacing: 1,
  },
  inputWrapper: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#080e1a", borderRadius: 12,
    borderWidth: 1, borderColor: "#1a2e4a", paddingHorizontal: 14,
  },
  input: { flex: 1, height: 50, color: "#cbd5e1", fontSize: 14 },
  toggleBtn: { paddingVertical: 6, paddingLeft: 8 },
  toggleText: { color: "#38bdf8", fontSize: 12, fontWeight: "700" },

  button: {
    backgroundColor: "#0369a1", borderRadius: 14, height: 52,
    alignItems: "center", justifyContent: "center", marginTop: 4,
    borderWidth: 1, borderColor: "#38bdf8",
  },
  buttonText: { color: "#fff", fontSize: 15, fontWeight: "800", letterSpacing: 0.5 },

  row: { flexDirection: "row", justifyContent: "center", marginTop: 22 },
  footerText: { color: "#475569", fontSize: 13 },
  link: { color: "#38bdf8", fontSize: 13, fontWeight: "700" },
});