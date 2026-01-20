import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Bem-vindo à Carteira Digital</Text>
        <Text style={styles.subtitle}>
          Acesse seus documentos pelo menu lateral
        </Text>
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>O que você pode fazer:</Text>
          <Text style={styles.infoText}>
            📄 Acessar seus documentos digitais{"\n"}
            💳 Visualizar sua carteira digital em PDF{"\n"}
            🔗 Gerenciar seus links de OneDrive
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
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 30,
  },
  infoBox: {
    backgroundColor: "#e3f2fd",
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#007AFF",
  },
  infoTitle: {
    fontWeight: "600",
    fontSize: 16,
    color: "#1976d2",
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: "#555",
    lineHeight: 24,
  },
});
