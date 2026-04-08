import React, { useEffect, useState, useContext } from "react";
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, ActivityIndicator, Alert,
} from "react-native";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

const getInitials = (name = "") =>
  name.split(" ").slice(0, 2).map((w) => w[0]?.toUpperCase()).join("");

export default function MyAppointments() {
  const { user } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(null);

  const load = async () => {
    try {
      const res = await API.get(`/appointments/${user._id}`);
      setAppointments(res.data);
    } catch (e) {
      console.log("Error:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const cancel = (id) => {
    Alert.alert(
      "Cancel Appointment",
      "Are you sure you want to cancel this booking?",
      [
        { text: "Keep It" },
        {
          text: "Cancel Booking", style: "destructive",
          onPress: async () => {
            setCancelling(id);
            try {
              await API.delete(`/appointments/${id}`);
              load();
            } catch {
              Alert.alert("Error", "Could not cancel. Please try again.");
            } finally {
              setCancelling(null);
            }
          }
        }
      ]
    );
  };

  if (loading) return (
    <View style={styles.centered}>
      <ActivityIndicator size="large" color="#38bdf8" />
      <Text style={styles.loadingText}>Loading appointments...</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>My Appointments</Text>
        <View style={styles.countBadge}>
          <Text style={styles.countBadgeText}>{appointments.length}</Text>
        </View>
      </View>

      <FlatList
        data={appointments}
        keyExtractor={(item) => item._id}
        contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const initials = getInitials(item.providerName || "AP");
          return (
            <View style={styles.card}>
              {/* Left accent bar */}
              <View style={styles.accentBar} />

              {/* Avatar */}
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{initials}</Text>
              </View>

              {/* Info */}
              <View style={styles.cardBody}>
                <Text style={styles.providerName}>{item.providerName || "Appointment"}</Text>
                <View style={styles.metaRow}>
                  <View style={styles.metaChip}>
                    <Text style={styles.metaLabel}>Time</Text>
                    <Text style={styles.metaValue}>{item.time}</Text>
                  </View>
                  <View style={[styles.metaChip, { marginLeft: 8 }]}>
                    <Text style={styles.metaLabel}>Date</Text>
                    <Text style={styles.metaValue}>
                      {item.date ? new Date(item.date).toLocaleDateString() : "—"}
                    </Text>
                  </View>
                </View>
                <View style={styles.statusBadge}>
                  <View style={styles.statusDot} />
                  <Text style={styles.statusText}>Confirmed</Text>
                </View>
              </View>

              {/* Cancel */}
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => cancel(item._id)}
                disabled={cancelling === item._id}
              >
                {cancelling === item._id
                  ? <ActivityIndicator size="small" color="#f87171" />
                  : <Text style={styles.cancelText}>X</Text>}
              </TouchableOpacity>
            </View>
          );
        }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <View style={styles.emptyBox}>
              <Text style={styles.emptyBoxText}>0</Text>
            </View>
            <Text style={styles.emptyTitle}>No appointments yet</Text>
            <Text style={styles.emptySubtitle}>Book a slot from the home screen</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#080e1a" },
  centered: {
    flex: 1, backgroundColor: "#080e1a",
    alignItems: "center", justifyContent: "center",
  },
  loadingText: { color: "#475569", marginTop: 14, fontSize: 14 },

  header: {
    flexDirection: "row", alignItems: "center",
    paddingTop: 58, paddingBottom: 22,
    paddingHorizontal: 20,
    borderBottomWidth: 1, borderBottomColor: "#0d1625",
  },
  title: { fontSize: 24, fontWeight: "800", color: "#e2e8f0", letterSpacing: -0.5 },
  countBadge: {
    marginLeft: 12, backgroundColor: "#0c2a4a",
    borderRadius: 10, paddingHorizontal: 10, paddingVertical: 4,
    borderWidth: 1, borderColor: "#1e3a5f",
  },
  countBadgeText: { color: "#38bdf8", fontSize: 13, fontWeight: "700" },

  card: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#0d1625", borderRadius: 16,
    padding: 14, marginBottom: 10,
    borderWidth: 1, borderColor: "#1a2e4a",
    overflow: "hidden",
  },
  accentBar: {
    position: "absolute", left: 0, top: 0, bottom: 0,
    width: 3, backgroundColor: "#38bdf8", borderRadius: 3,
  },
  avatar: {
    width: 46, height: 46, borderRadius: 14,
    backgroundColor: "#0c2a4a", borderWidth: 1, borderColor: "#1e3a5f",
    alignItems: "center", justifyContent: "center", marginLeft: 10,
  },
  avatarText: { color: "#38bdf8", fontSize: 15, fontWeight: "800" },

  cardBody: { flex: 1, marginLeft: 14 },
  providerName: {
    fontSize: 15, fontWeight: "700", color: "#e2e8f0",
    marginBottom: 8, letterSpacing: -0.2,
  },
  metaRow: { flexDirection: "row", marginBottom: 8 },
  metaChip: {
    backgroundColor: "#080e1a", borderRadius: 8, paddingHorizontal: 10,
    paddingVertical: 5, borderWidth: 1, borderColor: "#1a2e4a",
  },
  metaLabel: { fontSize: 9, color: "#475569", fontWeight: "700", textTransform: "uppercase", letterSpacing: 0.5 },
  metaValue: { fontSize: 12, color: "#94a3b8", fontWeight: "600", marginTop: 1 },

  statusBadge: {
    flexDirection: "row", alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "#052e16",
    borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3,
    borderWidth: 1, borderColor: "#14532d",
  },
  statusDot: {
    width: 5, height: 5, borderRadius: 3,
    backgroundColor: "#4ade80", marginRight: 5,
  },
  statusText: { color: "#4ade80", fontSize: 11, fontWeight: "700" },

  cancelBtn: {
    width: 34, height: 34, borderRadius: 10,
    backgroundColor: "#1c0a0a", borderWidth: 1, borderColor: "#450a0a",
    alignItems: "center", justifyContent: "center", marginLeft: 10,
  },
  cancelText: { color: "#f87171", fontSize: 13, fontWeight: "800" },

  empty: { alignItems: "center", marginTop: 90 },
  emptyBox: {
    width: 72, height: 72, borderRadius: 20,
    backgroundColor: "#0d1625", borderWidth: 1, borderColor: "#1a2e4a",
    alignItems: "center", justifyContent: "center", marginBottom: 18,
  },
  emptyBoxText: { color: "#1a2e4a", fontSize: 32, fontWeight: "900" },
  emptyTitle: { color: "#e2e8f0", fontSize: 18, fontWeight: "700", letterSpacing: -0.3 },
  emptySubtitle: { color: "#475569", fontSize: 13, marginTop: 7, letterSpacing: 0.2 },
});