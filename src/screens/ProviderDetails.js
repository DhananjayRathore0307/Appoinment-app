import React, { useContext, useState } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet,
  Image, ScrollView, ActivityIndicator, Alert,
} from "react-native";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

const categoryIcon = (cat) => {
  const map = { Dentist: "🦷", Salon: "✂️", Cardiologist: "❤️", "General Physician": "🩺", Orthopedic: "🦴", Dermatologist: "🌿", Neurologist: "🧠", "ENT Specialist": "👂" };
  return map[cat] || "🏥";
};

export default function ProviderDetails({ route, navigation }) {
  const { provider } = route.params;
  const { user } = useContext(AuthContext);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [booking, setBooking] = useState(false);

  const book = async () => {
    if (!selectedSlot) return Alert.alert("Select a slot", "Please choose a time slot.");
    setBooking(true);
    try {
      await API.post("/appointments", {
        userId: user._id,
        providerId: provider.id,
        time: selectedSlot,
        date: new Date().toISOString(),
      });
      Alert.alert("✅ Booked!", `Appointment at ${selectedSlot} confirmed.`, [
        { text: "View Bookings", onPress: () => navigation.navigate("MyAppointments") },
        { text: "OK" },
      ]);
    } catch {
      Alert.alert("Error", "Booking failed. Try again.");
    } finally {
      setBooking(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={styles.hero}>
          <Image source={{ uri: provider.image }} style={styles.heroImage} />
          <View style={styles.heroOverlay} />
          <View style={styles.heroContent}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{categoryIcon(provider.category)} {provider.category}</Text>
            </View>
            <Text style={styles.heroName}>{provider.name}</Text>
          </View>
        </View>

        <View style={styles.body}>
          {/* Stats */}
          <View style={styles.statsRow}>
            {[["📅", "Slots", provider.slots?.length || 0], ["⭐", "Rating", "4.8"], ["✅", "Verified", "Yes"]].map(([icon, label, val]) => (
              <View key={label} style={styles.statCard}>
                <Text style={styles.statIcon}>{icon}</Text>
                <Text style={styles.statLabel}>{label}</Text>
                <Text style={styles.statValue}>{val}</Text>
              </View>
            ))}
          </View>

          {/* Slots */}
          <Text style={styles.sectionTitle}>Choose a Time Slot</Text>
          <View style={styles.slotsGrid}>
            {(provider.slots || []).map((slot, i) => (
              <TouchableOpacity key={i}
                style={[styles.slot, selectedSlot === slot && styles.slotActive]}
                onPress={() => setSelectedSlot(slot)}>
                <Text style={[styles.slotText, selectedSlot === slot && styles.slotTextActive]}>🕐 {slot}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        {selectedSlot ? <Text style={styles.hint}>Selected: {selectedSlot}</Text> : null}
        <TouchableOpacity style={[styles.bookBtn, (!selectedSlot || booking) && styles.bookBtnOff]}
          onPress={book} disabled={!selectedSlot || booking}>
          {booking ? <ActivityIndicator color="#fff" /> : <Text style={styles.bookBtnText}>Confirm Booking →</Text>}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a" },
  hero: { height: 240, position: "relative" },
  heroImage: { width: "100%", height: "100%", backgroundColor: "#1e293b" },
  heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(15,23,42,0.65)" },
  heroContent: { position: "absolute", bottom: 20, left: 20 },
  badge: { backgroundColor: "#2563eb", borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, alignSelf: "flex-start", marginBottom: 8 },
  badgeText: { color: "#fff", fontSize: 12, fontWeight: "700" },
  heroName: { fontSize: 26, fontWeight: "800", color: "#f8fafc" },
  body: { padding: 20 },
  statsRow: { flexDirection: "row", gap: 10, marginBottom: 28 },
  statCard: { flex: 1, backgroundColor: "#1e293b", borderRadius: 14, padding: 14, alignItems: "center", borderWidth: 1, borderColor: "#334155" },
  statIcon: { fontSize: 22, marginBottom: 4 },
  statLabel: { fontSize: 11, color: "#64748b", fontWeight: "600" },
  statValue: { fontSize: 15, color: "#f1f5f9", fontWeight: "700", marginTop: 2 },
  sectionTitle: { fontSize: 12, fontWeight: "700", color: "#64748b", marginBottom: 14, textTransform: "uppercase", letterSpacing: 1 },
  slotsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  slot: { paddingHorizontal: 16, paddingVertical: 12, borderRadius: 12, backgroundColor: "#1e293b", borderWidth: 1, borderColor: "#334155" },
  slotActive: { backgroundColor: "#2563eb", borderColor: "#2563eb" },
  slotText: { color: "#94a3b8", fontSize: 14, fontWeight: "600" },
  slotTextActive: { color: "#fff" },
  footer: { padding: 20, backgroundColor: "#1e293b", borderTopWidth: 1, borderTopColor: "#334155" },
  hint: { color: "#60a5fa", fontSize: 13, textAlign: "center", marginBottom: 10 },
  bookBtn: { backgroundColor: "#2563eb", borderRadius: 14, height: 52, alignItems: "center", justifyContent: "center" },
  bookBtnOff: { opacity: 0.4 },
  bookBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});