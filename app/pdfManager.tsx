import AsyncStorage from "@react-native-async-storage/async-storage";
import * as DocumentPicker from "expo-document-picker";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function PDFManagerScreen() {
  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<{
    name: string;
    uri: string;
  } | null>(null);
  const router = useRouter();

  // Carregar arquivo selecionado anteriormente
  useEffect(() => {
    loadSelectedFile();
  }, []);

  const loadSelectedFile = async () => {
    try {
      const saved = await AsyncStorage.getItem("selectedPdf");
      if (saved) {
        setSelectedFile(JSON.parse(saved));
      }
    } catch (error) {
      console.error("❌ Erro ao carregar arquivo salvo:", error);
    }
  };

  const handlePickPdf = async () => {
    try {
      setLoading(true);

      const result = await DocumentPicker.getDocumentAsync({
        type: "application/pdf",
      });

      if (!result.canceled && result.assets.length > 0) {
        const file = result.assets[0];
        console.log("📄 PDF selecionado:", file.name, file.uri);

        // Salvar informações do PDF no AsyncStorage
        await AsyncStorage.setItem(
          "selectedPdf",
          JSON.stringify({
            name: file.name,
            uri: file.uri,
          }),
        );

        setSelectedFile({
          name: file.name,
          uri: file.uri,
        });

        Alert.alert("Sucesso", `PDF "${file.name}" selecionado!`, [
          {
            text: "Visualizar",
            onPress: () => {
              router.push("/wallet");
            },
          },
        ]);
      }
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
        <Text style={styles.title}>📂 Selecionar PDF</Text>
      </View>

      <View style={styles.content}>
        {/* Seção principal */}
        <View style={styles.mainSection}>
          <View style={styles.iconContainer}>
            <Text style={styles.largeIcon}>📄</Text>
          </View>

          <Text style={styles.mainTitle}>Escolha um PDF</Text>
          <Text style={styles.mainSubtitle}>
            Selecione um arquivo PDF do seu dispositivo
          </Text>

          <TouchableOpacity
            style={[styles.pickButton, loading && styles.buttonDisabled]}
            onPress={handlePickPdf}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text style={styles.pickButtonText}>
                📁 Procurar PDF no Dispositivo
              </Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Arquivo selecionado */}
        {selectedFile && (
          <View style={styles.selectedSection}>
            <Text style={styles.selectedTitle}>Arquivo Selecionado</Text>
            <View style={styles.fileCard}>
              <Text style={styles.fileIcon}>✅</Text>
              <View style={styles.fileInfo}>
                <Text style={styles.fileName} numberOfLines={2}>
                  {selectedFile.name}
                </Text>
                <Text style={styles.fileUri} numberOfLines={1}>
                  {selectedFile.uri.substring(
                    selectedFile.uri.lastIndexOf("/") + 1,
                  )}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.viewButton}
              onPress={() => router.push("/wallet")}
            >
              <Text style={styles.viewButtonText}>👁️ Visualizar PDF</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Informações */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>💡 Informações</Text>
          <Text style={styles.infoText}>
            • Suporta arquivos PDF de qualquer tamanho{"\n"}• Selecione um
            arquivo do seu dispositivo{"\n"}• O PDF será exibido imediatamente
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
  mainSection: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 32,
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 2,
    borderColor: "#e0e0e0",
  },
  iconContainer: {
    marginBottom: 16,
  },
  largeIcon: {
    fontSize: 72,
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#333",
    marginBottom: 8,
    textAlign: "center",
  },
  mainSubtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 24,
    textAlign: "center",
  },
  pickButton: {
    backgroundColor: "#007AFF",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 24,
    width: "100%",
    alignItems: "center",
  },
  pickButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  selectedSection: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: "#4CAF50",
  },
  selectedTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 12,
  },
  fileCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#F0F0F0",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  fileIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  fileInfo: {
    flex: 1,
  },
  fileName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  fileUri: {
    fontSize: 12,
    color: "#999",
    fontFamily: "monospace",
  },
  viewButton: {
    backgroundColor: "#4CAF50",
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: "center",
  },
  viewButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  infoSection: {
    backgroundColor: "#E3F2FD",
    borderRadius: 12,
    padding: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#007AFF",
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1976D2",
    marginBottom: 8,
  },
  infoText: {
    fontSize: 12,
    color: "#1565C0",
    lineHeight: 18,
  },
});
