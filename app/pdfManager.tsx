import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// Lista de PDFs disponíveis na pasta assets/documents
// IMPORTANTE: Manter sincronizado com PDF_MAP em wallet.tsx
const AVAILABLE_PDFS = [
  { name: "carteirinha-pedro", label: "👤 Carteirinha Pedro" },
  { name: "carteirinha-rafa", label: "👤 Carteirinha Rafa" },
  { name: "documento", label: "📄 Documento Padrão" },
  { name: "carteira", label: "💳 Carteira Digital" },
  // Adicione novos PDFs seguindo o padrão: { name: "nome-do-arquivo", label: "Descrição" }
];

export default function PDFManagerScreen() {
  const [pdfName, setPdfName] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLoadPdf = async () => {
    if (!pdfName.trim()) {
      Alert.alert("Erro", "Digite o nome do arquivo");
      return;
    }

    setLoading(true);

    try {
      const cleanName = pdfName.trim().toLowerCase();

      // Verificar se o PDF existe na lista de disponíveis
      const pdfExists = AVAILABLE_PDFS.find(
        (pdf) => pdf.name.toLowerCase() === cleanName,
      );

      if (!pdfExists) {
        Alert.alert(
          "PDF Não Encontrado",
          `O arquivo "${cleanName}.pdf" não existe na pasta de documentos.\n\nPDFs disponíveis:\n${AVAILABLE_PDFS.map((p) => `• ${p.name}`).join("\n")}`,
        );
        setLoading(false);
        return;
      }

      // Salvar o nome do PDF no AsyncStorage
      await AsyncStorage.setItem("pdfName", cleanName);
      console.log("✅ PDF salvo:", cleanName);

      // Verificar que foi salvo
      const saved = await AsyncStorage.getItem("pdfName");
      console.log("📱 Verificação - PDF salvo na memória:", saved);

      Alert.alert(
        "Sucesso",
        `PDF "${pdfExists.label}" carregado com sucesso!`,
        [
          {
            text: "OK",
            onPress: () => {
              setPdfName("");
              router.push("/wallet");
            },
          },
        ],
      );
    } catch (error) {
      console.error("❌ Erro ao carregar PDF:", error);
      Alert.alert("Erro", "Não foi possível carregar o PDF");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPdf = async (name: string) => {
    setLoading(true);
    try {
      await AsyncStorage.setItem("pdfName", name);
      console.log("✅ PDF selecionado:", name);

      Alert.alert("Sucesso", "PDF carregado!", [
        {
          text: "OK",
          onPress: () => {
            setPdfName("");
            router.push("/wallet");
          },
        },
      ]);
    } catch (error) {
      console.error("❌ Erro ao selecionar PDF:", error);
      Alert.alert("Erro", "Não foi possível selecionar o PDF");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📂 Gerenciar PDF</Text>
      </View>

      <View style={styles.content}>
        {/* Seção de input */}
        <View style={styles.inputSection}>
          <Text style={styles.sectionTitle}>Carregar PDF por Nome</Text>
          <Text style={styles.label}>Digite o nome do arquivo (sem .pdf):</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: documento, carteirinha-pedro"
            value={pdfName}
            onChangeText={setPdfName}
            editable={!loading}
            placeholderTextColor="#999"
          />
          <TouchableOpacity
            style={[styles.loadButton, loading && styles.buttonDisabled]}
            onPress={handleLoadPdf}
            disabled={loading}
          >
            <Text style={styles.loadButtonText}>
              {loading ? "Carregando..." : "Carregar PDF"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Seção de PDFs disponíveis */}
        <View style={styles.availableSection}>
          <Text style={styles.sectionTitle}>PDFs Disponíveis</Text>
          <FlatList
            data={AVAILABLE_PDFS}
            keyExtractor={(item) => item.name}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.pdfItem}
                onPress={() => handleSelectPdf(item.name)}
                disabled={loading}
              >
                <View style={styles.pdfInfo}>
                  <Text style={styles.pdfLabel}>{item.label}</Text>
                  <Text style={styles.pdfName}>{item.name}.pdf</Text>
                </View>
                <Text style={styles.selectArrow}>→</Text>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* Dica */}
        <View style={styles.tipSection}>
          <Text style={styles.tipTitle}>💡 Dica:</Text>
          <Text style={styles.tipText}>
            Para adicionar novos PDFs, coloque-os na pasta{"\n"}
            <Text style={styles.monospace}>assets/documents/</Text>
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#333",
  },
  content: {
    flex: 1,
    padding: 16,
  },
  inputSection: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
    fontSize: 14,
    color: "#333",
    backgroundColor: "#fafafa",
  },
  loadButton: {
    backgroundColor: "#007AFF",
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: "center",
  },
  loadButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  availableSection: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  pdfItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  pdfInfo: {
    flex: 1,
  },
  pdfLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  pdfName: {
    fontSize: 12,
    color: "#999",
    fontFamily: "monospace",
  },
  selectArrow: {
    fontSize: 18,
    color: "#007AFF",
    marginLeft: 12,
  },
  tipSection: {
    backgroundColor: "#E3F2FD",
    borderRadius: 12,
    padding: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#007AFF",
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1976D2",
    marginBottom: 4,
  },
  tipText: {
    fontSize: 12,
    color: "#1565C0",
    lineHeight: 18,
  },
  monospace: {
    fontFamily: "monospace",
    backgroundColor: "#fff",
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
});
