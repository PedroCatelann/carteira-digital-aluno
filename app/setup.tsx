import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// PDFs disponíveis que estão em assets/documents/
const AVAILABLE_PDFS = [
  { name: "documento", label: "📄 Documento Padrão" },
  { name: "carteira", label: "💳 Carteira Digital" },
];

export default function SetupScreen() {
  const [selectedPdf, setSelectedPdf] = useState(AVAILABLE_PDFS[0].name);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSavePdf = async () => {
    setLoading(true);
    try {
      console.log("💾 Salvando PDF no AsyncStorage:", selectedPdf);
      await AsyncStorage.setItem("pdfName", selectedPdf);
      console.log("✅ PDF salvo com sucesso:", selectedPdf);

      // Verificar se foi salvo
      const verify = await AsyncStorage.getItem("pdfName");
      console.log("🔍 Verificação - PDF na memória:", verify);

      Alert.alert("Sucesso", "PDF selecionado com sucesso!", [
        {
          text: "OK",
          onPress: () => {
            console.log("→ Navegando para /wallet");
            setLoading(false);
            router.push("/wallet");
          },
        },
      ]);
    } catch (error) {
      console.error("❌ Erro ao salvar PDF:", error);
      Alert.alert("Erro", "Não foi possível salvar o PDF");
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>⚙️ Selecione o PDF</Text>
        <Text style={styles.subtitle}>
          Escolha qual documento PDF deseja visualizar:
        </Text>

        <View style={styles.pdfList}>
          {AVAILABLE_PDFS.map((pdf) => (
            <TouchableOpacity
              key={pdf.name}
              style={[
                styles.pdfOption,
                selectedPdf === pdf.name && styles.pdfOptionSelected,
              ]}
              onPress={() => setSelectedPdf(pdf.name)}
              disabled={loading}
            >
              <View style={styles.radioButton}>
                {selectedPdf === pdf.name && (
                  <View style={styles.radioButtonInner} />
                )}
              </View>
              <Text style={styles.pdfOptionText}>{pdf.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleSavePdf}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Usar Este PDF</Text>
          )}
        </TouchableOpacity>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>ℹ️ PDFs nos Assets</Text>
          <Text style={styles.infoText}>
            Os PDFs estão armazenados diretamente no aplicativo, na pasta:
            {"\n\n"}
            <Text style={styles.infoCode}>assets/documents/</Text>
            {"\n\n"}
            Todos os PDFs listados acima já estão disponíveis para usar!
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#333",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 20,
    textAlign: "center",
  },
  pdfList: {
    marginBottom: 20,
  },
  pdfOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 14,
    marginBottom: 10,
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  pdfOptionSelected: {
    backgroundColor: "#e3f2fd",
    borderColor: "#007AFF",
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#007AFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  radioButtonInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#007AFF",
  },
  pdfOptionText: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
  button: {
    backgroundColor: "#007AFF",
    borderRadius: 8,
    padding: 15,
    alignItems: "center",
    marginBottom: 20,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  infoBox: {
    backgroundColor: "#e3f2fd",
    padding: 14,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#007AFF",
  },
  infoTitle: {
    fontWeight: "600",
    fontSize: 14,
    color: "#0277bd",
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    color: "#01579b",
    lineHeight: 20,
  },
  infoCode: {
    fontFamily: "monospace",
    backgroundColor: "#fff",
    paddingHorizontal: 4,
    color: "#d32f2f",
    fontWeight: "600",
  },
});
