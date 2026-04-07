import React, { useEffect, useState, useContext } from "react";
import {
  View, Text, FlatList, TouchableOpacity, Image,
  ActivityIndicator, StyleSheet, TextInput,
} from "react-native";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

const CATEGORIES = ["All", "Dentist", "Salon", "Cardiologist", "General Physician", "Orthopedic", "Dermatologist", "Neurologist", "ENT Specialist"];

const categoryIcon = (cat) => {
  const map = { Dentist: "🦷", Salon: "✂️", Cardiologist: "❤️", "General Physician": "🩺", Orthopedic: "🦴", Dermatologist: "🌿", Neurologist: "🧠", "ENT Specialist": "👂" };
  return map[cat] || "🏥";
};

export default function HomeScreen({ navigation }) {
  const { logout } = useContext(AuthContext);
  const [providers, setProviders] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => { fetchProviders(); }, []);

  useEffect(() => {
    let data = providers;
    if (activeCategory !== "All") data = data.filter(p => p.category === activeCategory);
    if (search.trim()) data = data.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    setFiltered(data);
  }, [search, activeCategory, providers]);

  const fetchProviders = async () => {
    try {
      const res = await API.get("/providers");
      const safe = res.data.map(item => ({
        ...item,
        id: item.id?.toString() || Math.random().toString(),
        image: item.image || "https://via.placeholder.com/150",
      }));
      setProviders(safe);
      setFiltered(safe);
    } catch (e) {
      console.log("Error:", e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color="#2563eb" />
      <Text style={styles.loadingText}>Finding providers...</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <View>
          <Text style={styles.greeting}>Hello 👋</Text>
          <Text style={styles.subGreeting}>Find & book your appointment</Text>
        </View>
        <View style={styles.topBarActions}>
          <TouchableOpacity style={styles.apptBtn} onPress={() => navigation.navigate("MyAppointments")}>
            <Text style={styles.apptBtnText}>My Bookings</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
            <Text style={styles.logoutText}>↩</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchWrapper}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search doctors, salons..."
          placeholderTextColor="#64748b"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Category Chips */}
      <FlatList
        horizontal showsHorizontalScrollIndicator={false}
        data={CATEGORIES}
        keyExtractor={(i) => i}
        style={styles.chipList}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.chip, activeCategory === item && styles.chipActive]}
            onPress={() => setActiveCategory(item)}
          >
            <Text style={[styles.chipText, activeCategory === item && styles.chipTextActive]}>
              {item === "All" ? "✨ All" : `${categoryIcon(item)} ${item}`}
            </Text>
          </TouchableOpacity>
        )}
      />

      {/* Count */}
      <Text style={styles.countText}>{filtered.length} providers found</Text>

      {/* Provider List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("ProviderDetails", { provider: item })}
            activeOpacity={0.85}
          >
            <Image source={{ uri: item.image }} style={styles.avatar} />
            <View style={styles.cardBody}>
              <Text style={styles.providerName}>{item.name}</Text>
              <View style={styles.badgeRow}>
                <Text style={styles.badge}>{categoryIcon(item.category)} {item.category}</Text>
              </View>
              <Text style={styles.slotsText}>🕐 {item.slots?.length || 0} slots available</Text>
            </View>
            <View style={styles.arrowContainer}>
              <Text style={styles.arrow}>›</Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🔎</Text>
            <Text style={styles.emptyText}>No providers found</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a" },
  loadingContainer: { flex: 1, backgroundColor: "#0f172a", alignItems: "center", justifyContent: "center" },
  loadingText: { color: "#64748b", marginTop: 12, fontSize: 14 },
  topBar: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 16, paddingTop: 56, paddingBottom: 16 },
  greeting: { fontSize: 22, fontWeight: "800", color: "#f1f5f9" },
  subGreeting: { fontSize: 13, color: "#64748b", marginTop: 2 },
  topBarActions: { flexDirection: "row", alignItems: "center", gap: 8 },
  apptBtn: { backgroundColor: "#1e293b", borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderColor: "#334155" },
  apptBtnText: { color: "#60a5fa", fontSize: 12, fontWeight: "600" },
  logoutBtn: { width: 36, height: 36, borderRadius: 10, backgroundColor: "#1e293b", alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "#334155" },
  logoutText: { fontSize: 18, color: "#f87171" },
  searchWrapper: { flexDirection: "row", alignItems: "center", backgroundColor: "#1e293b", borderRadius: 14, marginHorizontal: 16, marginBottom: 12, paddingHorizontal: 14, borderWidth: 1, borderColor: "#334155" },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, height: 48, color: "#f1f5f9", fontSize: 15 },
  chipList: { maxHeight: 48, marginBottom: 4 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: "#1e293b", marginRight: 8, borderWidth: 1, borderColor: "#334155" },
  chipActive: { backgroundColor: "#2563eb", borderColor: "#2563eb" },
  chipText: { color: "#64748b", fontSize: 13, fontWeight: "600" },
  chipTextActive: { color: "#fff" },
  countText: { color: "#475569", fontSize: 12, paddingHorizontal: 16, marginVertical: 10 },
  card: { flexDirection: "row", alignItems: "center", backgroundColor: "#1e293b", borderRadius: 16, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: "#334155" },
  avatar: { width: 64, height: 64, borderRadius: 14, backgroundColor: "#334155" },
  cardBody: { flex: 1, marginLeft: 14 },
  providerName: { fontSize: 16, fontWeight: "700", color: "#f1f5f9", marginBottom: 4 },
  badgeRow: { flexDirection: "row" },
  badge: { backgroundColor: "#1d4ed820", color: "#60a5fa", fontSize: 12, fontWeight: "600", paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  slotsText: { color: "#64748b", fontSize: 12, marginTop: 6 },
  arrowContainer: { paddingLeft: 8 },
  arrow: { fontSize: 28, color: "#334155", fontWeight: "300" },
  empty: { alignItems: "center", marginTop: 60 },
  emptyIcon: { fontSize: 48 },
  emptyText: { color: "#64748b", marginTop: 12, fontSize: 16 },
});