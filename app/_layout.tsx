import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFocusEffect, useRouter } from "expo-router";
import { Drawer } from "expo-router/drawer";
import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/use-color-scheme";

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [isFirstTime, setIsFirstTime] = useState(true);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    checkFirstTime();
  }, []);

  // Verificar mudanças quando a tela recebe foco
  useFocusEffect(
    useCallback(() => {
      checkFirstTime();
    }, []),
  );

  const checkFirstTime = async () => {
    try {
      const savedUrl = await AsyncStorage.getItem("pdfUrl");
      setIsFirstTime(!savedUrl);
      setLoading(false);
    } catch (error) {
      console.error("Erro ao verificar primeira inicialização:", error);
      setIsFirstTime(true);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Drawer>
        {/* <Drawer.Screen
          name="index"
          options={{
            title: "Início",
            drawerLabel: "Início",
          }}
        />
        <Drawer.Screen
          name="setup"
          options={{
            title: "Configuração",
            drawerLabel: "Configuração",
            // Sempre disponível para alterar link
          }}
        /> */}
        <Drawer.Screen
          name="wallet"
          options={{
            title: "Carteira Digital",
            drawerLabel: "💳 Carteira Digital",
          }}
        />
        <Drawer.Screen
          name="pdfManager"
          options={{
            title: "Gerenciar PDF",
            drawerLabel: "📂 Gerenciar PDF",
          }}
        />
        {/* Esconder rotas que não queremos no menu */}
        <Drawer.Screen
          name="(tabs)"
          options={{
            drawerItemStyle: { display: "none" },
          }}
        />
        <Drawer.Screen
          name="modal"
          options={{
            drawerItemStyle: { display: "none" },
          }}
        />
        <Drawer.Screen
          name="setup"
          options={{
            drawerItemStyle: { display: "none" },
          }}
        />
        <Drawer.Screen
          name="index"
          options={{
            drawerItemStyle: { display: "none" },
          }}
        />
      </Drawer>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
