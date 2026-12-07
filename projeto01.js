import { useEffect, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from "react-native";

const STARTER_IDS = [1, 4, 7, 25, 39, 94, 133, 143];

export default function App() {
  const [pokemonList, setPokemonList] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Chamada à PokeAPI para buscar um Pokémon por nome ou número
  async function fetchOnePokemon(nameOrId) {
    const cleanQuery = String(nameOrId).toLowerCase().trim();
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${cleanQuery}`);
    if (!res.ok) {
      throw new Error("Pokémon não encontrado");
    }
    return res.json();
  }

  async function loadStarters() {
    setLoading(true);
    setErrorMsg("");
    try {
      const results = await Promise.all(STARTER_IDS.map((id) => fetchOnePokemon(id)));
      setPokemonList(results);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleSearch() {
    if (!search.trim()) return;
    setLoading(true);
    setErrorMsg("");
    try {
      const data = await fetchOnePokemon(search);
      setPokemonList([data]);
    } catch (err) {
      setPokemonList([]);
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStarters();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Pokédex Expo</Text>

      <View style={styles.searchRow}>
        <TextInput
          style={styles.input}
          placeholder="Nome ou ID (ex: pikachu ou 25)"
          placeholderTextColor="#888"
          value={search}
          onChangeText={setSearch}
          autoCapitalize="none"
        />
        <TouchableOpacity style={styles.btn} onPress={handleSearch}>
          <Text style={styles.btnText}>Buscar</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.secondaryBtn} onPress={loadStarters}>
        <Text style={styles.secondaryBtnText}>Listar Clássicos</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="#e3350d" style={{ marginTop: 20 }} />}
      {errorMsg ? <Text style={styles.error}>{errorMsg}</Text> : null}

      <FlatList
        data={pokemonList}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ paddingVertical: 12 }}
        renderItem={({ item }) => {
          const sprite =
            item.sprites?.other?.["official-artwork"]?.front_default ||
            item.sprites?.front_default;
          const types = item.types.map((t) => t.type.name).join(" • ");
          const hp = item.stats?.[0]?.base_stat ?? "-";
          const atk = item.stats?.[1]?.base_stat ?? "-";

          return (
            <View style={styles.card}>
              {sprite ? <Image source={{ uri: sprite }} style={styles.sprite} /> : null}
              <Text style={styles.name}>
                #{item.id} {item.name.toUpperCase()}
              </Text>
              <Text style={styles.info}>Tipos: {types}</Text>
              <Text style={styles.info}>
                HP: {hp} | ATK: {atk}
              </Text>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212", padding: 16 },
  title: { fontSize: 26, fontWeight: "bold", color: "#fff", textAlign: "center", marginBottom: 14 },
  searchRow: { flexDirection: "row", gap: 8 },
  input: {
    flex: 1,
    backgroundColor: "#1e1e1e",
    color: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#333",
  },
  btn: { backgroundColor: "#e3350d", justifyContent: "center", paddingHorizontal: 16, borderRadius: 8 },
  btnText: { color: "#fff", fontWeight: "bold" },
  secondaryBtn: {
    marginTop: 8,
    backgroundColor: "#2a2a2a",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  secondaryBtnText: { color: "#f5f5f5", fontWeight: "600" },
  error: { color: "#ff6b6b", textAlign: "center", marginTop: 12 },
  card: {
    backgroundColor: "#1e1e1e",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: "center",
  },
  sprite: { width: 120, height: 120, marginBottom: 8 },
  name: { fontSize: 18, fontWeight: "bold", color: "#fff" },
  info: { color: "#cccccc", marginTop: 4 },
});
