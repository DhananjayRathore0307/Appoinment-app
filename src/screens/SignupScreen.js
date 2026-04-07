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

  const update = (key, val) => setForm({ ...form, [key]: val });

  const handleSignup = async () => {
    setLoading(true);
    try {
      await signup(form);
      navigation.navigate("Login");
    } catch { alert("Signup failed. Try again."); }
    finally { setLoading(false); }
  };

  const Field = ({ label, icon, field, ...props }) => (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputWrapper}>
        <Text style={styles.icon}>{icon}</Text>
        <TextInput style={styles.input} placeholderTextColor="#64748b"
          onChangeText={(v) => update(field, v)} value={form[field]} {...props} />
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoIcon}>🩺</Text>
          </View>
          <Text style={styles.appName}>BookMySlot</Text>
          <Text style={styles.tagline}>Create your account</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>Get started</Text>
          <Text style={styles.subtitle}>Fill in your details below</Text>

          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
              <Text style={styles.label}>First Name</Text>
              <View style={styles.inputWrapper}>
                <TextInput style={styles.input} placeholder="John" placeholderTextColor="#64748b"
                  onChangeText={(v) => update("firstName", v)} value={form.firstName} />
              </View>
            </View>
            <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
              <Text style={styles.label}>Last Name</Text>
              <View style={styles.inputWrapper}>
                <TextInput style={styles.input} placeholder="Doe" placeholderTextColor="#64748b"
                  onChangeText={(v) => update("lastName", v)} value={form.lastName} />
              </View>
            </View>
          </View>

          <Field label="Email" icon="✉️" field="email" placeholder="you@example.com"
            keyboardType="email-address" autoCapitalize="none" />
          <Field label="Password" icon="🔒" field="password" placeholder="Create password"
            secureTextEntry={true} />

          <TouchableOpacity style={[styles.button, loading && { opacity: 0.6 }]}
            onPress={handleSignup} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Create Account →</Text>}
          </TouchableOpacity>

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate("Login")}>
              <Text style={styles.link}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a" },
  scroll: { paddingHorizontal: 24, paddingVertical: 48 },
  header: { alignItems: "center", marginBottom: 32 },
  logoCircle: { width: 72, height: 72, borderRadius: 36, backgroundColor: "#1d4ed8", alignItems: "center", justifyContent: "center", marginBottom: 12 },
  logoIcon: { fontSize: 34 },
  appName: { fontSize: 28, fontWeight: "800", color: "#f8fafc", letterSpacing: 0.5 },
  tagline: { fontSize: 13, color: "#64748b", marginTop: 4 },
  card: { backgroundColor: "#1e293b", borderRadius: 24, padding: 28, shadowColor: "#000", shadowOpacity: 0.4, shadowRadius: 20, elevation: 12 },
  title: { fontSize: 22, fontWeight: "700", color: "#f1f5f9", marginBottom: 4 },
  subtitle: { fontSize: 13, color: "#64748b", marginBottom: 24 },
  row: { flexDirection: "row" },
  inputGroup: { marginBottom: 16 },
  label: { fontSize: 12, fontWeight: "600", color: "#94a3b8", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.8 },
  inputWrapper: { flexDirection: "row", alignItems: "center", backgroundColor: "#0f172a", borderRadius: 12, borderWidth: 1, borderColor: "#334155", paddingHorizontal: 12 },
  icon: { fontSize: 16, marginRight: 8 },
  input: { flex: 1, height: 50, color: "#f1f5f9", fontSize: 15 },
  button: { backgroundColor: "#2563eb", borderRadius: 14, height: 52, alignItems: "center", justifyContent: "center", marginTop: 8 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "700", letterSpacing: 0.5 },
  footerRow: { flexDirection: "row", justifyContent: "center", marginTop: 20 },
  footerText: { color: "#64748b", fontSize: 14 },
  link: { color: "#60a5fa", fontSize: 14, fontWeight: "700" },
});