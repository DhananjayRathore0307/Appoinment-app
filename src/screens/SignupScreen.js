import React, { useState, useContext } from "react";
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator,
} from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function SignupScreen({ navigation }) {
  const { signup } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "" });
  const [showPass, setShowPass] = useState(false);

  const update = (key, val) => setForm({ ...form, [key]: val });

  const handleSignup = async () => {
    setLoading(true);
    try {
      await signup(form);
      navigation.navigate("Login");
    } catch {
      alert("Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoMark}>
            <Text style={styles.logoLetter}>B</Text>
          </View>
          <Text style={styles.appName}>BookMySlot</Text>
          <Text style={styles.tagline}>Create your account</Text>
        </View>

        {/* Card */}
        <View style={styles.card}>
          <Text style={styles.title}>Get started</Text>
          <Text style={styles.subtitle}>Fill in your details below</Text>

          {/* Name row */}
          <View style={styles.nameRow}>
            <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
              <Text style={styles.label}>First Name</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  placeholder="John"
                  placeholderTextColor="#334155"
                  onChangeText={(v) => update("firstName", v)}
                  value={form.firstName}
                />
              </View>
            </View>
            <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
              <Text style={styles.label}>Last Name</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  placeholder="Doe"
                  placeholderTextColor="#334155"
                  onChangeText={(v) => update("lastName", v)}
                  value={form.lastName}
                />
              </View>
            </View>
          </View>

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
                onChangeText={(v) => update("email", v)}
                value={form.email}
              />
            </View>
          </View>

          {/* Password */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder="Create a password"
                placeholderTextColor="#334155"
                secureTextEntry={!showPass}
                onChangeText={(v) => update("password", v)}
                value={form.password}
              />
              <TouchableOpacity onPress={() => setShowPass(!showPass)} style={styles.toggleBtn}>
                <Text style={styles.toggleText}>{showPass ? "Hide" : "Show"}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Submit */}
          <TouchableOpacity
            style={[styles.button, loading && { opacity: 0.6 }]}
            onPress={handleSignup}
            disabled={loading}
          >
            {loading
              ? <ActivityIndicator color="#fff" />
              : <Text style={styles.buttonText}>Create Account</Text>}
          </TouchableOpacity>

          {/* Footer */}
          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate("Login")}>
              <Text style={styles.link}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Terms note */}
        <Text style={styles.termsText}>
          By creating an account you agree to our Terms of Service and Privacy Policy.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#080e1a" },
  scroll: { paddingHorizontal: 24, paddingTop: 52, paddingBottom: 40 },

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
  subtitle: { fontSize: 13, color: "#475569", marginBottom: 24, letterSpacing: 0.2 },

  nameRow: { flexDirection: "row" },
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

  footerRow: { flexDirection: "row", justifyContent: "center", marginTop: 22 },
  footerText: { color: "#475569", fontSize: 13 },
  link: { color: "#38bdf8", fontSize: 13, fontWeight: "700" },

  termsText: {
    textAlign: "center", color: "#334155",
    fontSize: 11, marginTop: 20, lineHeight: 17, letterSpacing: 0.2,
  },
});