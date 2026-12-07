import { useEffect, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from "react-native";

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function App() {
  const [pool, setPool] = useState([]);
  const [question, setQuestion] = useState(null);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);

  // Busca personagens na The Rick and Morty API
  async function loadPool() {
    setLoading(true);
    const randomPage = Math.floor(Math.random() * 40) + 1;
    const res = await fetch(`https://rickandmortyapi.com/api/character?page=${randomPage}`);
    const data = await res.json();
    const characters = data.results || [];
    setPool(characters);
    buildQuestion(characters);
    setLoading(false);
  }

  function buildQuestion(sourceList = pool) {
    if (sourceList.length < 4) return;
    const picked = shuffle(sourceList).slice(0, 4);
    const target = picked[0];
    const uniqueOrigins = [...new Set(picked.map((c) => c.origin?.name || "unknown"))];

    setSelected(null);
    setQuestion({
      target,
      options: shuffle(uniqueOrigins),
    });
  }

  useEffect(() => {
    loadPool();
  }, []);

  function handleAnswer(option) {
    if (selected) return;
    setSelected(option);
    if (option === question.target.origin?.name) {
      setScore((prev) => prev + 10);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Quiz Rick and Morty</Text>
      <Text style={styles.score}>Pontuação: {score}</Text>

      {loading || !question ? (
        <ActivityIndicator size="large" color="#80ed99" style={{ marginTop: 30 }} />
      ) : (
        <View style={styles.card}>
          <Image source={{ uri: question.target.image }} style={styles.avatar} />
          <Text style={styles.charName}>{question.target.name}</Text>
          <Text style={styles.prompt}>Qual é a origem deste personagem?</Text>

          {question.options.map((opt) => {
            const isCorrect = opt === question.target.origin?.name;
            const isChosen = opt === selected;
            let bgColor = "#415a77";
            if (selected) {
              if (isCorrect) bgColor = "#2b9348";
              else if (isChosen) bgColor = "#d00000";
            }

            return (
              <TouchableOpacity
                key={opt}
                style={[styles.optionBtn, { backgroundColor: bgColor }]}
                onPress={() => handleAnswer(opt)}
                disabled={Boolean(selected)}
              >
                <Text style={styles.optionText}>{opt}</Text>
              </TouchableOpacity>
            );
          })}

          {selected ? (
            <View style={{ marginTop: 12, alignItems: "center" }}>
              <Text style={styles.feedback}>
                {selected === question.target.origin?.name
                  ? "Acertou! +10 pontos"
                  : `Resposta certa: ${question.target.origin?.name}`}
              </Text>
              <TouchableOpacity style={styles.nextBtn} onPress={() => buildQuestion(pool)}>
                <Text style={styles.nextBtnText}>Próxima Pergunta</Text>
              </TouchableOpacity>
            </View>
          ) : null}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0d1b2a", padding: 16, justifyContent: "center" },
  title: { fontSize: 24, fontWeight: "bold", color: "#e0e1dd", textAlign: "center" },
  score: { fontSize: 16, color: "#80ed99", textAlign: "center", marginVertical: 8 },
  card: { backgroundColor: "#1b263b", borderRadius: 14, padding: 18, alignItems: "center" },
  avatar: { width: 150, height: 150, borderRadius: 12, marginBottom: 12 },
  charName: { fontSize: 20, fontWeight: "bold", color: "#fff" },
  prompt: { color: "#cbd5e1", marginTop: 4, marginBottom: 12, textAlign: "center" },
  optionBtn: { width: "100%", padding: 12, borderRadius: 8, marginVertical: 5 },
  optionText: { color: "#fff", textAlign: "center", fontWeight: "600" },
  feedback: { color: "#fff", fontWeight: "bold", marginBottom: 10 },
  nextBtn: { backgroundColor: "#80ed99", paddingHorizontal: 18, paddingVertical: 10, borderRadius: 8 },
  nextBtnText: { color: "#0d1b2a", fontWeight: "bold" },
});
