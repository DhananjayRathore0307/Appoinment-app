import React, { useContext, useState } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet,
  ScrollView, ActivityIndicator, Alert,
} from "react-native";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

const categoryColor = (cat) => {
  const map = {
    Dentist: "#38bdf8", Salon: "#f472b6", Cardiologist: "#fb7185",
    "General Physician": "#34d399", Orthopedic: "#a78bfa",
    Dermatologist: "#86efac", Neurologist: "#fbbf24", "ENT Specialist": "#67e8f9",
  };
  return map[cat] || "#60a5fa";
};

const getInitials = (name = "") =>
  name.split(" ").slice(0, 2).map((w) => w[0]?.toUpperCase()).join("");

export default function ProviderDetails({ route, navigation }) {
  const { provider } = route.params;
  const { user } = useContext(AuthContext);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [booking, setBooking] = useState(false);

  const color = categoryColor(provider.category);
  const initials = getInitials(provider.name);

  const book = async () => {
    if (!selectedSlot) return Alert.alert("No slot selected", "Please choose a time slot.");
    setBooking(true);
    try {
      await API.post("/appointments", {
        userId: user._id,
        providerId: provider.id,
        time: selectedSlot,
        date: new Date().toISOString(),
      });
      Alert.alert("Booking Confirmed", `Your appointment at ${selectedSlot} has been booked.`, [
        { text: "View Bookings", onPress: () => navigation.navigate("MyAppointments") },
        { text: "Done" },
      ]);
    } catch {
      Alert.alert("Error", "Booking failed. Please try again.");
    } finally {
      setBooking(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Hero Block */}
        <View style={[styles.hero, { borderBottomColor: color + "30" }]}>
          {/* Large avatar */}
          <View style={[styles.heroAvatar, { borderColor: color + "60", backgroundColor: color + "10" }]}>
            <Text style={[styles.heroAvatarText, { color }]}>{initials}</Text>
          </View>

          <View style={styles.heroInfo}>
            <View style={[styles.catBadge, { backgroundColor: color + "18", borderColor: color + "30" }]}>
              <Text style={[styles.catBadgeText, { color }]}>{provider.category}</Text>
            </View>
            <Text style={styles.heroName}>{provider.name}</Text>
            <Text style={styles.heroSub}>Available for appointments</Text>
          </View>
        </View>

        <View style={styles.body}>

          {/* Stats */}
          <View style={styles.statsRow}>
            {[
              ["Slots", provider.slots?.length || 0],
              ["Rating", "4.8"],
              ["Status", "Active"],
            ].map(([label, val]) => (
              <View key={label} style={styles.statCard}>
                <Text style={[styles.statValue, { color }]}>{val}</Text>
                <Text style={styles.statLabel}>{label}</Text>
              </View>
            ))}
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Slots */}
          <Text style={styles.sectionTitle}>Available Time Slots</Text>
          {(provider.slots || []).length === 0 ? (
            <View style={styles.noSlots}>
              <Text style={styles.noSlotsText}>No slots available at this time</Text>
            </View>
          ) : (
            <View style={styles.slotsGrid}>
              {(provider.slots || []).map((slot, i) => (
                <TouchableOpacity
                  key={i}
                  style={[
                    styles.slot,
                    selectedSlot === slot && {
                      backgroundColor: color + "18",
                      borderColor: color,
                    },
                  ]}
                  onPress={() => setSelectedSlot(slot)}
                >
                  <Text style={[
                    styles.slotText,
                    selectedSlot === slot && { color },
                  ]}>
                    {slot}
                  </Text>
                  {selectedSlot === slot && (
                    <View style={[styles.slotDot, { backgroundColor: color }]} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        {selectedSlot ? (
          <View style={[styles.selectedRow, { borderColor: color + "40" }]}>
            <Text style={styles.selectedLabel}>Selected</Text>
            <Text style={[styles.selectedVal, { color }]}>{selectedSlot}</Text>
          </View>
        ) : null}
        <TouchableOpacity
          style={[
            styles.bookBtn,
            { borderColor: color },
            (!selectedSlot || booking) && styles.bookBtnOff,
          ]}
          onPress={book}
          disabled={!selectedSlot || booking}
        >
          {booking
            ? <ActivityIndicator color="#fff" />
            : <Text style={styles.bookBtnText}>Confirm Booking</Text>}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#080e1a" },

  hero: {
    flexDirection: "row", alignItems: "center",
    padding: 24, paddingTop: 56,
    borderBottomWidth: 1,
    backgroundColor: "#0a1220",
  },
  heroAvatar: {
    width: 80, height: 80, borderRadius: 24,
    borderWidth: 2, alignItems: "center", justifyContent: "center",
    marginRight: 20,
  },
  heroAvatarText: { fontSize: 28, fontWeight: "900", letterSpacing: -1 },
  heroInfo: { flex: 1 },
  catBadge: {
    alignSelf: "flex-start", borderRadius: 8, paddingHorizontal: 10,
    paddingVertical: 4, borderWidth: 1, marginBottom: 8,
  },
  catBadgeText: { fontSize: 11, fontWeight: "800", letterSpacing: 0.5, textTransform: "uppercase" },
  heroName: { fontSize: 22, fontWeight: "800", color: "#e2e8f0", letterSpacing: -0.5, marginBottom: 4 },
  heroSub: { fontSize: 12, color: "#475569", letterSpacing: 0.2 },

  body: { padding: 20 },

  statsRow: {
    flexDirection: "row", gap: 10, marginBottom: 24,
  },
  statCard: {
    flex: 1, backgroundColor: "#0d1625", borderRadius: 14, padding: 16,
    alignItems: "center", borderWidth: 1, borderColor: "#1a2e4a",
  },
  statValue: { fontSize: 20, fontWeight: "900", marginBottom: 4, letterSpacing: -0.5 },
  statLabel: { fontSize: 11, color: "#475569", fontWeight: "700", textTransform: "uppercase", letterSpacing: 0.5 },

  divider: { height: 1, backgroundColor: "#0d1625", marginBottom: 24 },

  sectionTitle: {
    fontSize: 11, fontWeight: "700", color: "#475569",
    marginBottom: 14, textTransform: "uppercase", letterSpacing: 1.2,
  },
  noSlots: {
    backgroundColor: "#0d1625", borderRadius: 12, padding: 20,
    alignItems: "center", borderWidth: 1, borderColor: "#1a2e4a",
  },
  noSlotsText: { color: "#475569", fontSize: 13 },

  slotsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  slot: {
    flexDirection: "row", alignItems: "center",
    paddingHorizontal: 18, paddingVertical: 12, borderRadius: 12,
    backgroundColor: "#0d1625", borderWidth: 1, borderColor: "#1a2e4a",
  },
  slotText: { color: "#64748b", fontSize: 13, fontWeight: "700" },
  slotDot: { width: 5, height: 5, borderRadius: 3, marginLeft: 8 },

  footer: {
    padding: 20, paddingBottom: 32,
    backgroundColor: "#0a1220",
    borderTopWidth: 1, borderTopColor: "#0d1625",
  },
  selectedRow: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    backgroundColor: "#080e1a", borderRadius: 10, paddingHorizontal: 14,
    paddingVertical: 10, marginBottom: 12, borderWidth: 1,
  },
  selectedLabel: { color: "#475569", fontSize: 12, fontWeight: "600" },
  selectedVal: { fontSize: 13, fontWeight: "800" },

  bookBtn: {
    borderRadius: 14, height: 52,
    alignItems: "center", justifyContent: "center",
    backgroundColor: "#0c2a4a", borderWidth: 1.5,
  },
  bookBtnOff: { opacity: 0.35 },
  bookBtnText: { color: "#e2e8f0", fontSize: 15, fontWeight: "800", letterSpacing: 0.4 },
});