import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import { useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import WebView from "react-native-webview";

// Criar um contexto para carregar PDFs dinamicamente
const pdfContext = require.context("../assets/documents", false, /\.pdf$/);

// Função para carregar PDF dinamicamente baseado no nome
function getPdfAsset(pdfName: string): any {
  try {
    // Carregar o PDF usando o contexto dinâmico
    const pdfAsset = pdfContext(`./${pdfName}.pdf`);
    console.log("✅ PDF carregado dinamicamente:", pdfName);
    return pdfAsset;
  } catch (error) {
    console.error("❌ PDF não encontrado:", pdfName);
    throw new Error(`PDF não encontrado: ${pdfName}`);
  }
}

export default function DigitalWalletScreen() {
  const [pdfName, setPdfName] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      console.log("🔄 Wallet screen focused - carregando PDF");

      const loadPdfName = async () => {
        try {
          setLoading(true);
          const savedName = await AsyncStorage.getItem("pdfName");
          console.log("📱 PDF salvo na memória:", savedName);

          if (savedName && savedName.trim() !== "") {
            setPdfName(savedName);
            setError(null);
            console.log("✅ PDF carregado:", savedName);
          } else {
            console.log("⚠️ Nenhum PDF configurado - indo para pdfManager");
            setError(null);
            setPdfName(null);
            setTimeout(() => {
              router.replace("/pdfManager");
            }, 500);
          }
        } catch (error) {
          console.error("❌ Erro ao carregar PDF:", error);
          setError("Erro ao carregar o documento");
        } finally {
          setLoading(false);
        }
      };

      loadPdfName();

      return () => {
        console.log("🔙 Wallet screen unfocused");
      };
    }, [router]),
  );

  const handleChangePdf = () => {
    Alert.alert("Alterar PDF", "Deseja selecionar outro PDF?", [
      {
        text: "Cancelar",
        style: "cancel",
      },
      {
        text: "Alterar",
        onPress: async () => {
          try {
            await AsyncStorage.removeItem("pdfName");
            console.log("🗑️ PDF removido do AsyncStorage");
            // Recarregar a página
            setPdfName(null);
            setError(null);
            router.push("/setup");
          } catch (error) {
            console.error("Erro ao limpar PDF:", error);
            Alert.alert("Erro", "Não foi possível alterar o PDF");
          }
        },
      },
    ]);
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>⚠️ {error}</Text>
          <TouchableOpacity
            style={styles.setupButton}
            onPress={() => router.push("/setup")}
          >
            <Text style={styles.setupButtonText}>Ir para Configuração</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (!pdfName) {
    return (
      <View style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>⚠️ Nenhum PDF configurado</Text>
          <TouchableOpacity
            style={styles.setupButton}
            onPress={() => router.push("/setup")}
          >
            <Text style={styles.setupButtonText}>Ir para Configuração</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* <View style={styles.header}>
        <View>
          <Text style={styles.title}>📄 Carteira Digital</Text>
          <Text style={styles.subtitle}>{pdfName}</Text>
        </View>
        <TouchableOpacity style={styles.changeButton} onPress={handleChangePdf}>
          <Text style={styles.changeButtonText}>Trocar</Text>
        </TouchableOpacity>
      </View> */}

      <PDFViewer pdfName={pdfName} />

      {/* <View style={styles.footer}>
        <Text style={styles.footerText}>📦 PDF nos assets do app</Text>
      </View> */}
    </View>
  );
}

function PDFViewer({ pdfName }: { pdfName: string }) {
  const [pdfUri, setPdfUri] = useState<string>("");
  const [loadError, setLoadError] = useState<string>("");

  useFocusEffect(
    useCallback(() => {
      const loadPdf = async () => {
        try {
          console.log("📖 Carregando PDF:", pdfName);
          setLoadError("");

          // Obter o asset usando a função
          const pdfAsset = getPdfAsset(pdfName);

          // Resolver o asset para obter a URI
          const assetSource = Image.resolveAssetSource(pdfAsset);
          console.log("✅ Asset source:", assetSource);

          // Ler o arquivo como base64 usando fetch
          const response = await fetch(assetSource.uri);
          const blob = await response.blob();
          const reader = new FileReader();

          const base64 = await new Promise<string>((resolve, reject) => {
            reader.onloadend = () => {
              const result = reader.result as string;
              const base64Part = result.split(",")[1];
              resolve(base64Part);
            };
            reader.onerror = reject;
            reader.readAsDataURL(blob);
          });

          console.log("✅ PDF convertido para base64, tamanho:", base64.length);
          const dataUri = `data:application/pdf;base64,${base64}`;
          setPdfUri(dataUri);
          setLoadError("");
        } catch (error) {
          const errorMsg =
            error instanceof Error ? error.message : String(error);
          console.error("❌ Erro ao carregar PDF:", errorMsg);
          setLoadError(`Erro ao carregar: ${errorMsg}`);
        }
      };

      loadPdf();
    }, [pdfName]),
  );

  if (loadError) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>⚠️ {loadError}</Text>
      </View>
    );
  }

  if (!pdfUri) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (Platform.OS === "web") {
    return <PDFViewerWeb pdfUri={pdfUri} />;
  }

  return <PDFViewerMobile pdfUri={pdfUri} />;
}

function PDFViewerWeb({ pdfUri }: { pdfUri: string }) {
  return (
    <View style={styles.webViewContainer}>
      <iframe
        title="PDF Viewer"
        src={`https://docs.google.com/gviewer?url=${encodeURIComponent(pdfUri)}&embedded=true`}
        style={{
          width: "100%",
          height: "100%",
          border: "none",
        }}
      />
    </View>
  );
}

function PDFViewerMobile({ pdfUri }: { pdfUri: string }) {
  const [loading, setLoading] = useState(true);

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>PDF Viewer</title>
      <style>
        * { margin: 0; padding: 0; }
        body { 
          font-family: Arial, sans-serif;
          background: #f0f0f0;
          display: flex;
          flex-direction: column;
        }
        #pdf-container { 
          flex: 1;
          overflow: auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 10px;
        }
        canvas { 
          max-width: 100%;
          height: auto;
          margin: 10px 0;
          background: white;
          border: 1px solid #ddd;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        #controls {
          background: white;
          padding: 10px;
          border-bottom: 1px solid #ddd;
          text-align: center;
          font-size: 14px;
        }
        #error {
          color: #d32f2f;
          padding: 20px;
          text-align: center;
        }
      </style>
    </head>
    <body>
      <div id="controls">Carregando PDF...</div>
      <div id="pdf-container"></div>
      <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"><\/script>
      <script>
        console.log('Iniciando carregamento do PDF...');
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        
        const pdfUrl = '${pdfUri}';
        console.log('PDF URL:', pdfUrl);
        const container = document.getElementById('pdf-container');
        const controls = document.getElementById('controls');
        
        let totalPages = 0;
        
        const loadingTask = pdfjsLib.getDocument(pdfUrl);
        
        loadingTask.promise.then(pdf => {
          console.log('PDF carregado com sucesso! Total de páginas:', pdf.numPages);
          totalPages = pdf.numPages;
          controls.innerHTML = 'Documento com ' + totalPages + ' página(s) ✅';
          
          for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
            pdf.getPage(pageNum).then(page => {
              console.log('Renderizando página:', pageNum);
              const scale = 1.5;
              const viewport = page.getViewport({ scale });
              
              const canvas = document.createElement('canvas');
              const context = canvas.getContext('2d');
              canvas.width = viewport.width;
              canvas.height = viewport.height;
              
              const renderContext = {
                canvasContext: context,
                viewport: viewport
              };
              
              page.render(renderContext).promise.then(() => {
                console.log('Página renderizada:', pageNum);
                container.appendChild(canvas);
              }).catch(err => {
                console.error('Erro ao renderizar página', pageNum, ':', err);
              });
            }).catch(err => {
              console.error('Erro ao obter página', pageNum, ':', err);
            });
          }
        }).catch(err => {
          console.error('Erro ao carregar PDF:', err);
          controls.innerHTML = '❌ Erro ao carregar PDF: ' + err.message;
        });
      </script>
    </body>
    </html>
  `;

  return (
    <WebView
      source={{ html }}
      style={styles.webview}
      onLoadStart={() => {
        console.log("📱 WebView começou a carregar");
        setLoading(true);
      }}
      onLoadEnd={() => {
        console.log("📱 WebView terminou de carregar");
        setLoading(false);
      }}
      onError={(error) => {
        console.error("❌ Erro no WebView:", error);
      }}
      onMessage={(event) => {
        console.log("📱 Mensagem do WebView:", event.nativeEvent.data);
      }}
      javaScriptEnabled={true}
      startInLoadingState={true}
      renderLoading={() => (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      )}
      scalesPageToFit={true}
      scrollEnabled={true}
      originWhitelist={["*"]}
      allowFileAccess={true}
      allowUniversalAccessFromFileURLs={true}
      mixedContentMode="always"
    />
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#333",
  },
  subtitle: {
    fontSize: 12,
    color: "#999",
    marginTop: 2,
  },
  changeButton: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 5,
  },
  changeButtonText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "600",
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  mobilePreview: {
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
  },
  previewCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 24,
    alignItems: "center",
    width: "100%",
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  previewIcon: {
    fontSize: 64,
    marginBottom: 12,
  },
  previewName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
    textAlign: "center",
  },
  previewHint: {
    fontSize: 13,
    color: "#666",
    textAlign: "center",
    marginBottom: 12,
  },
  previewInfo: {
    fontSize: 12,
    color: "#999",
    textAlign: "center",
    fontStyle: "italic",
  },
  previewError: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  webPreview: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 24,
    alignItems: "center",
  },
  webTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    marginBottom: 12,
  },
  webMessage: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 16,
    lineHeight: 20,
  },
  webInfo: {
    fontSize: 13,
    color: "#666",
    marginBottom: 20,
    textAlign: "center",
  },
  highlight: {
    fontWeight: "600",
    color: "#007AFF",
    fontFamily: "monospace",
  },
  downloadButton: {
    backgroundColor: "#4CAF50",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 6,
  },
  downloadButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  errorText: {
    color: "#d32f2f",
    fontSize: 16,
    marginBottom: 20,
    textAlign: "center",
  },
  setupButton: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 6,
  },
  setupButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  footer: {
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
  },
  footerText: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
  },
  webViewContainer: {
    flex: 1,
    backgroundColor: "#fff",
  },
  webview: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
});
