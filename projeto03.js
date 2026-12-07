import { useEffect, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
} from "react-native";

const HOUSES = ["all", "Gryffindor", "Slytherin", "Ravenclaw", "Hufflepuff"];

export default function App() {
  const [characters, setCharacters] = useState([]);
  const [selectedHouse, setSelectedHouse] = useState("all");
  const [encounter, setEncounter] = useState(null);
  const [caught, setCaught] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusMsg, setStatusMsg] = useState("");

  // Chamada à HP-API para carregar os personagens de Harry Potter
  async function loadCharacters() {
    setLoading(true);
    try {
      const res = await fetch("https://hp-api.onrender.com/api/characters");
      const data = await res.json();
      const withPhoto = (data || []).filter((c) => c.image);
      setCharacters(withPhoto);
      if (withPhoto.length > 0) {
        setEncounter(withPhoto[Math.floor(Math.random() * withPhoto.length)]);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCharacters();
  }, []);

  function handleExplore() {
    setStatusMsg("");
    const filtered =
      selectedHouse === "all"
        ? characters
        : characters.filter((c) => c.house === selectedHouse);

    if (filtered.length === 0) {
      setStatusMsg("Sem personagens com foto nessa casa.");
      return;
    }
    const randomChar = filtered[Math.floor(Math.random() * filtered.length)];
    setEncounter(randomChar);
  }

  function handleCapture() {
    if (!encounter) return;
    const exists = caught.some((item) => item.name === encounter.name);
    if (!exists) {
      setCaught((prev) => [...prev, encounter]);
      setStatusMsg(`${encounter.name} capturado!`);
    } else {
      setStatusMsg(`${encounter.name} já está na sua coleção.`);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <Text style={styles.title}>Caça-Bruxos Expo</Text>

        <View style={styles.houseRow}>
          {HOUSES.map((house) => (
            <TouchableOpacity
              key={house}
              style={[styles.houseChip, selectedHouse === house && styles.houseChipActive]}
              onPress={() => setSelectedHouse(house)}
            >
              <Text style={styles.houseText}>{house === "all" ? "Todas" : house}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.exploreBtn} onPress={handleExplore}>
          <Text style={styles.exploreBtnText}>Explorar Novo Personagem</Text>
        </TouchableOpacity>

        {loading ? (
          <ActivityIndicator size="large" color="#d4af37" style={{ marginTop: 20 }} />
        ) : encounter ? (
          <View style={styles.encounterCard}>
            <Image source={{ uri: encounter.image }} style={styles.portrait} />
            <Text style={styles.charName}>{encounter.name}</Text>
            <Text style={styles.meta}>Casa: {encounter.house || "Desconhecida"}</Text>
            <Text style={styles.meta}>Patrono: {encounter.patronus || "Não informado"}</Text>

            <TouchableOpacity style={styles.captureBtn} onPress={handleCapture}>
              <Text style={styles.captureBtnText}>Capturar</Text>
            </TouchableOpacity>

            {statusMsg ? <Text style={styles.status}>{statusMsg}</Text> : null}
          </View>
        ) : null}

        <Text style={styles.sectionTitle}>Coleção Capturada ({caught.length})</Text>
        <View style={styles.collectionGrid}>
          {caught.map((person) => (
            <View key={person.name} style={styles.miniCard}>
              <Image source={{ uri: person.image }} style={styles.miniImg} />
              <Text style={styles.miniName} numberOfLines={1}>
                {person.name}
              </Text>
              <Text style={styles.miniHouse}>{person.house || "Sem casa"}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#1a1625", padding: 16 },
  title: { fontSize: 24, fontWeight: "bold", color: "#f4f1de", textAlign: "center", marginBottom: 12 },
  houseRow: { flexDirection: "row", flexWrap: "wrap", gap: 6, justifyContent: "center", marginBottom: 12 },
  houseChip: { backgroundColor: "#2d263d", paddingHorizontal: 10, paddingVertical: 6, borderRadius: 16 },
  houseChipActive: { backgroundColor: "#d4af37" },
  houseText: { color: "#fff", fontSize: 12, fontWeight: "bold" },
  exploreBtn: { backgroundColor: "#d4af37", padding: 12, borderRadius: 8, alignItems: "center", marginBottom: 14 },
  exploreBtnText: { color: "#1a1625", fontWeight: "bold", fontSize: 15 },
  encounterCard: { backgroundColor: "#282236", padding: 16, borderRadius: 12, alignItems: "center", marginBottom: 18 },
  portrait: { width: 120, height: 160, borderRadius: 8, marginBottom: 10 },
  charName: { fontSize: 20, fontWeight: "bold", color: "#fff" },
  meta: { color: "#d8d4e8", marginTop: 2 },
  captureBtn: { backgroundColor: "#5e548e", paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8, marginTop: 12 },
  captureBtnText: { color: "#fff", fontWeight: "bold" },
  status: { color: "#ffd166", marginTop: 8, fontWeight: "600" },
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#f4f1de", marginBottom: 10 },
  collectionGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  miniCard: { width: "47%", backgroundColor: "#282236", padding: 10, borderRadius: 10, alignItems: "center" },
  miniImg: { width: 70, height: 90, borderRadius: 6, marginBottom: 6 },
  miniName: { color: "#fff", fontWeight: "bold", fontSize: 13 },
  miniHouse: { color: "#bdb5d5", fontSize: 11 },
});
