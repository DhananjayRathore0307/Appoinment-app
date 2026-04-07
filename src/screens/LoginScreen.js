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
      <View style={styles.header}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoIcon}>🩺</Text>
        </View>
        <Text style={styles.appName}>BookMySlot</Text>
        <Text style={styles.tagline}>Your health, your schedule</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.subtitle}>Sign in to continue</Text>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email</Text>
          <View style={styles.inputWrapper}>
            <Text style={styles.icon}>✉️</Text>
            <TextInput style={styles.input} placeholder="you@example.com"
              placeholderTextColor="#64748b" keyboardType="email-address"
              autoCapitalize="none" onChangeText={setEmail} value={email} />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Password</Text>
          <View style={styles.inputWrapper}>
            <Text style={styles.icon}>🔒</Text>
            <TextInput style={styles.input} placeholder="Enter password"
              placeholderTextColor="#64748b" secureTextEntry={!showPass}
              onChangeText={setPassword} value={password} />
            <TouchableOpacity onPress={() => setShowPass(!showPass)}>
              <Text style={styles.icon}>{showPass ? "🙈" : "👁️"}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={[styles.button, loading && { opacity: 0.6 }]} onPress={handleLogin} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Sign In →</Text>}
        </TouchableOpacity>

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
  container: { flex: 1, backgroundColor: "#0f172a", justifyContent: "center", paddingHorizontal: 24 },
  header: { alignItems: "center", marginBottom: 32 },
  logoCircle: { width: 72, height: 72, borderRadius: 36, backgroundColor: "#1d4ed8", alignItems: "center", justifyContent: "center", marginBottom: 12 },
  logoIcon: { fontSize: 34 },
  appName: { fontSize: 28, fontWeight: "800", color: "#f8fafc", letterSpacing: 0.5 },
  tagline: { fontSize: 13, color: "#64748b", marginTop: 4 },
  card: { backgroundColor: "#1e293b", borderRadius: 24, padding: 28, shadowColor: "#000", shadowOpacity: 0.4, shadowRadius: 20, elevation: 12 },
  title: { fontSize: 22, fontWeight: "700", color: "#f1f5f9", marginBottom: 4 },
  subtitle: { fontSize: 13, color: "#64748b", marginBottom: 24 },
  inputGroup: { marginBottom: 16 },
  label: { fontSize: 12, fontWeight: "600", color: "#94a3b8", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.8 },
  inputWrapper: { flexDirection: "row", alignItems: "center", backgroundColor: "#0f172a", borderRadius: 12, borderWidth: 1, borderColor: "#334155", paddingHorizontal: 12 },
  icon: { fontSize: 16, marginRight: 8 },
  input: { flex: 1, height: 50, color: "#f1f5f9", fontSize: 15 },
  button: { backgroundColor: "#2563eb", borderRadius: 14, height: 52, alignItems: "center", justifyContent: "center", marginTop: 8 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "700", letterSpacing: 0.5 },
  row: { flexDirection: "row", justifyContent: "center", marginTop: 20 },
  footerText: { color: "#64748b", fontSize: 14 },
  link: { color: "#60a5fa", fontSize: 14, fontWeight: "700" },
});