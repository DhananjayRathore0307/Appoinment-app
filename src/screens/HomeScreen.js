import React, { useEffect, useState, useContext } from "react";
import {
  View, Text, FlatList, TouchableOpacity,
  ActivityIndicator, StyleSheet, TextInput,
} from "react-native";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

const CATEGORIES = [
  { label: "All",               abbr: "ALL", color: "#38bdf8" },
  { label: "Dentist",           abbr: "DN",  color: "#38bdf8" },
  { label: "Salon",             abbr: "SL",  color: "#f472b6" },
  { label: "Cardiologist",      abbr: "CA",  color: "#fb7185" },
  { label: "General Physician", abbr: "GP",  color: "#34d399" },
  { label: "Orthopedic",        abbr: "OR",  color: "#a78bfa" },
  { label: "Dermatologist",     abbr: "DM",  color: "#86efac" },
  { label: "Neurologist",       abbr: "NR",  color: "#fbbf24" },
  { label: "ENT Specialist",    abbr: "EN",  color: "#67e8f9" },
];

const categoryColor = (cat) =>
  CATEGORIES.find((c) => c.label === cat)?.color || "#60a5fa";

const categoryAbbr = (cat) =>
  CATEGORIES.find((c) => c.label === cat)?.abbr || "HC";

const getInitials = (name = "") =>
  name.split(" ").slice(0, 2).map((w) => w[0]?.toUpperCase()).join("");

export default function HomeScreen({ navigation }) {
  const { logout } = useContext(AuthContext);
  const [providers, setProviders] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [showCategories, setShowCategories] = useState(false);

  useEffect(() => { fetchProviders(); }, []);

  useEffect(() => {
    let data = providers;
    if (activeCategory !== "All") {
      data = data.filter(
        (p) => p.category?.trim().toLowerCase() === activeCategory.trim().toLowerCase()
      );
    }
    if (search.trim()) {
      data = data.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    setFiltered(data);
  }, [search, activeCategory, providers]);

  const fetchProviders = async () => {
    try {
      const res = await API.get("/providers");
      const safe = res.data.map((item) => ({
        ...item,
        id: item.id?.toString() || Math.random().toString(),
        category: item.category?.trim(),
      }));
      console.log("API categories:", [...new Set(safe.map((p) => p.category))]);
      setProviders(safe);
      setFiltered(safe);
    } catch (e) {
      console.log("Error fetching providers:", e);
    } finally {
      setLoading(false);
    }
  };

  const activeCat = CATEGORIES.find((c) => c.label === activeCategory);

  if (loading) return (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color="#38bdf8" />
      <Text style={styles.loadingText}>Finding providers...</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <View>
          <Text style={styles.greeting}>Hello</Text>
          <Text style={styles.subGreeting}>Find and book your appointment</Text>
        </View>
        <View style={styles.topBarActions}>
          <TouchableOpacity
            style={styles.apptBtn}
            onPress={() => navigation.navigate("MyAppointments")}
          >
            <Text style={styles.apptBtnText}>My Bookings</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
            <Text style={styles.logoutText}>Exit</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchWrapper}>
        <Text style={styles.searchLabel}>Search</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Doctors, salons, specialists..."
          placeholderTextColor="#475569"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Active Category Bar */}
      <TouchableOpacity
        style={styles.activeCatBar}
        onPress={() => setShowCategories((v) => !v)}
        activeOpacity={0.8}
      >
        <View style={styles.activeCatLeft}>
          <View style={[styles.activeCatDot, { backgroundColor: activeCat?.color || "#38bdf8" }]} />
          <Text style={[styles.activeCatLabel, { color: activeCat?.color || "#38bdf8" }]}>
            {activeCategory}
          </Text>
        </View>
        <Text style={styles.activeCatToggle}>
          {showCategories ? " Hide Categories" : " Show Categories"}
        </Text>
      </TouchableOpacity>

      {/* Category Grid */}
      {showCategories && (
        <View style={styles.categoryGrid}>
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.label;
            return (
              <TouchableOpacity
                key={cat.label}
                style={[
                  styles.catItem,
                  isActive && { borderColor: cat.color, backgroundColor: cat.color + "15" },
                ]}
                onPress={() => {
                  setActiveCategory(cat.label);
                  setShowCategories(false);
                }}
                activeOpacity={0.75}
              >
                {/* Abbr badge */}
                <View style={[styles.catBadge, { backgroundColor: cat.color + "20", borderColor: cat.color + "40" }]}>
                  <Text style={[styles.catBadgeText, { color: cat.color }]}>{cat.abbr}</Text>
                </View>

                <Text
                  style={[
                    styles.catLabel,
                    { color: isActive ? cat.color : "#64748b" },
                  ]}
                  numberOfLines={2}
                >
                  {cat.label}
                </Text>

                {isActive && (
                  <View style={[styles.catActiveDot, { backgroundColor: cat.color }]} />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      {/* Count */}
      <Text style={styles.countText}>{filtered.length} providers available</Text>

      {/* Provider List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const color = categoryColor(item.category);
          const abbr = categoryAbbr(item.category);
          const initials = getInitials(item.name);
          return (
            <TouchableOpacity
              style={styles.card}
              onPress={() => navigation.navigate("ProviderDetails", { provider: item })}
              activeOpacity={0.8}
            >
              <View style={[styles.avatar, { borderColor: color + "40" }]}>
                <Text style={[styles.avatarText, { color }]}>{initials}</Text>
              </View>

              <View style={styles.cardBody}>
                <Text style={styles.providerName}>{item.name}</Text>
                <View style={styles.tagRow}>
                  <View style={[styles.tag, { backgroundColor: color + "18" }]}>
                    <Text style={[styles.tagText, { color }]}>
                      {abbr}{"  "}{item.category}
                    </Text>
                  </View>
                </View>
                <Text style={styles.slotsText}>
                  {item.slots?.length || 0} slots available
                </Text>
              </View>

              <View style={[styles.arrowBox, { borderColor: color + "30" }]}>
                <Text style={[styles.arrow, { color }]}>›</Text>
              </View>
            </TouchableOpacity>
          );
        }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Text style={styles.emptyIconText}>?</Text>
            </View>
            <Text style={styles.emptyText}>No providers found</Text>
            <Text style={styles.emptySubText}>Try adjusting your search or category</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#080e1a" },
  loadingContainer: {
    flex: 1, backgroundColor: "#080e1a",
    alignItems: "center", justifyContent: "center",
  },
  loadingText: { color: "#475569", marginTop: 14, fontSize: 14, letterSpacing: 0.3 },

  topBar: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
    paddingHorizontal: 20, paddingTop: 58, paddingBottom: 20,
    borderBottomWidth: 1, borderBottomColor: "#0f1e35",
  },
  greeting: { fontSize: 24, fontWeight: "800", color: "#e2e8f0", letterSpacing: -0.5 },
  subGreeting: { fontSize: 12, color: "#475569", marginTop: 3, letterSpacing: 0.2 },
  topBarActions: { flexDirection: "row", alignItems: "center", gap: 8 },
  apptBtn: {
    borderRadius: 10, paddingHorizontal: 14, paddingVertical: 8,
    backgroundColor: "#0f1e35", borderWidth: 1, borderColor: "#1e3a5f",
  },
  apptBtnText: { color: "#38bdf8", fontSize: 12, fontWeight: "700", letterSpacing: 0.3 },
  logoutBtn: {
    borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8,
    backgroundColor: "#0f1e35", borderWidth: 1, borderColor: "#1e293b",
  },
  logoutText: { color: "#64748b", fontSize: 11, fontWeight: "600" },

  searchWrapper: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#0d1625", borderRadius: 14,
    marginHorizontal: 16, marginTop: 18, marginBottom: 12,
    paddingHorizontal: 16, borderWidth: 1, borderColor: "#1a2e4a",
  },
  searchLabel: {
    color: "#334155", fontSize: 12, fontWeight: "700",
    marginRight: 10, letterSpacing: 0.5,
  },
  searchInput: { flex: 1, height: 48, color: "#cbd5e1", fontSize: 14 },

  activeCatBar: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    marginHorizontal: 16, marginBottom: 8,
    backgroundColor: "#0d1625", borderRadius: 12,
    paddingHorizontal: 14, paddingVertical: 11,
    borderWidth: 1, borderColor: "#1a2e4a",
  },
  activeCatLeft: { flexDirection: "row", alignItems: "center", gap: 8 },
  activeCatDot: { width: 8, height: 8, borderRadius: 4 },
  activeCatLabel: { fontSize: 14, fontWeight: "700", letterSpacing: 0.2 },
  activeCatToggle: { color: "#334155", fontSize: 12, fontWeight: "600" },

  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 12,
    paddingBottom: 4,
    gap: 8,
  },
  catItem: {
    width: "30%",
    backgroundColor: "#0d1625",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#1a2e4a",
    paddingVertical: 14,
    paddingHorizontal: 10,
    alignItems: "center",
    position: "relative",
    gap: 8,
  },
  catBadge: {
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  catBadgeText: {
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 1,
  },
  catLabel: {
    fontSize: 11,
    fontWeight: "600",
    textAlign: "center",
    lineHeight: 15,
    letterSpacing: 0.1,
  },
  catActiveDot: {
    position: "absolute", top: 8, right: 8,
    width: 6, height: 6, borderRadius: 3,
  },

  countText: {
    color: "#334155", fontSize: 11, paddingHorizontal: 20,
    marginVertical: 10, letterSpacing: 0.5, textTransform: "uppercase",
  },

  card: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#0d1625", borderRadius: 18, padding: 16,
    marginBottom: 10, borderWidth: 1, borderColor: "#1a2e4a",
  },
  avatar: {
    width: 52, height: 52, borderRadius: 16,
    backgroundColor: "#0a1628", borderWidth: 1.5,
    alignItems: "center", justifyContent: "center",
  },
  avatarText: { fontSize: 16, fontWeight: "800", letterSpacing: 1 },
  cardBody: { flex: 1, marginLeft: 14 },
  providerName: {
    fontSize: 15, fontWeight: "700", color: "#e2e8f0",
    marginBottom: 5, letterSpacing: -0.2,
  },
  tagRow: { flexDirection: "row", marginBottom: 5 },
  tag: { borderRadius: 7, paddingHorizontal: 8, paddingVertical: 3 },
  tagText: { fontSize: 11, fontWeight: "700", letterSpacing: 0.4 },
  slotsText: { color: "#334155", fontSize: 11, letterSpacing: 0.2 },

  arrowBox: {
    width: 30, height: 30, borderRadius: 8, borderWidth: 1,
    alignItems: "center", justifyContent: "center", marginLeft: 8,
  },
  arrow: { fontSize: 22, fontWeight: "300", lineHeight: 26 },

  empty: { alignItems: "center", marginTop: 72 },
  emptyIcon: {
    width: 64, height: 64, borderRadius: 32,
    backgroundColor: "#0d1625", borderWidth: 1, borderColor: "#1a2e4a",
    alignItems: "center", justifyContent: "center", marginBottom: 16,
  },
  emptyIconText: { color: "#334155", fontSize: 28, fontWeight: "800" },
  emptyText: { color: "#e2e8f0", fontSize: 16, fontWeight: "700" },
  emptySubText: { color: "#475569", fontSize: 13, marginTop: 6 },
});