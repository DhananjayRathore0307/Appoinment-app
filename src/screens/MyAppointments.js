import React, { useEffect, useState, useContext } from "react";
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, ActivityIndicator, Alert,
} from "react-native";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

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
    Alert.alert("Cancel Appointment", "Are you sure you want to cancel?", [
      { text: "No" },
      {
        text: "Yes, Cancel", style: "destructive", onPress: async () => {
          setCancelling(id);
          try {
            await API.delete(`/appointments/${id}`);
            load();
          } catch { Alert.alert("Error", "Could not cancel."); }
          finally { setCancelling(null); }
        }
      }
    ]);
  };

  if (loading) return (
    <View style={styles.centered}>
      <ActivityIndicator size="large" color="#2563eb" />
      <Text style={styles.loadingText}>Loading appointments...</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Appointments</Text>
        <Text style={styles.subtitle}>{appointments.length} bookings</Text>
      </View>

      <FlatList
        data={appointments}
        keyExtractor={(item) => item._id}
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardLeft}>
              <View style={styles.iconBox}>
                <Text style={styles.cardIcon}>📋</Text>
              </View>
            </View>
            <View style={styles.cardBody}>
              <Text style={styles.providerName}>{item.providerName || "Appointment"}</Text>
              <View style={styles.row}>
                <Text style={styles.detail}>🕐 {item.time}</Text>
                <Text style={styles.detail}>  📅 {item.date ? new Date(item.date).toLocaleDateString() : "—"}</Text>
              </View>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>● Confirmed</Text>
              </View>
            </View>
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => cancel(item._id)}
              disabled={cancelling === item._id}
            >
              {cancelling === item._id
                ? <ActivityIndicator size="small" color="#f87171" />
                : <Text style={styles.cancelText}>✕</Text>}
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📭</Text>
            <Text style={styles.emptyTitle}>No appointments yet</Text>
            <Text style={styles.emptySubtitle}>Book a slot from the home screen</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a" },
  centered: { flex: 1, backgroundColor: "#0f172a", alignItems: "center", justifyContent: "center" },
  loadingText: { color: "#64748b", marginTop: 12, fontSize: 14 },
  header: { paddingTop: 56, paddingBottom: 20, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: "#1e293b" },
  title: { fontSize: 26, fontWeight: "800", color: "#f1f5f9" },
  subtitle: { fontSize: 13, color: "#64748b", marginTop: 4 },
  card: { flexDirection: "row", alignItems: "center", backgroundColor: "#1e293b", borderRadius: 16, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: "#334155" },
  cardLeft: { marginRight: 14 },
  iconBox: { width: 48, height: 48, borderRadius: 12, backgroundColor: "#0f172a", alignItems: "center", justifyContent: "center" },
  cardIcon: { fontSize: 22 },
  cardBody: { flex: 1 },
  providerName: { fontSize: 16, fontWeight: "700", color: "#f1f5f9", marginBottom: 4 },
  row: { flexDirection: "row", flexWrap: "wrap" },
  detail: { fontSize: 12, color: "#64748b", marginBottom: 6 },
  statusBadge: { alignSelf: "flex-start", backgroundColor: "#14532d30", paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  statusText: { color: "#4ade80", fontSize: 11, fontWeight: "600" },
  cancelBtn: { width: 36, height: 36, borderRadius: 10, backgroundColor: "#450a0a40", alignItems: "center", justifyContent: "center", marginLeft: 10 },
  cancelText: { color: "#f87171", fontSize: 16, fontWeight: "700" },
  empty: { alignItems: "center", marginTop: 80 },
  emptyIcon: { fontSize: 56 },
  emptyTitle: { color: "#f1f5f9", fontSize: 18, fontWeight: "700", marginTop: 16 },
  emptySubtitle: { color: "#64748b", fontSize: 14, marginTop: 6 },
});