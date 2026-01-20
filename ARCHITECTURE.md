# 📊 ESTRUTURA VISUAL DO PROJETO

## 🎯 Visão Geral da Arquitetura

```
┌────────────────────────────────────────────────────────────────┐
│                    CARTEIRA DIGITAL                             │
│              React Native + Expo + TypeScript                   │
└────────────────────────────────────────────────────────────────┘
                              │
                ┌─────────────┴─────────────┐
                │                           │
           📱 FRONTEND                  ⚙️  CONFIG
            (React Native)         (Expo + TypeScript)
                │                           │
    ┌───────────┼────────────┐         ┌────┴──────┐
    │           │            │         │           │
  app/      Navigation    Screens   package.json  app.json
   │         (Drawer)       (TSX)    tsconfig    .vscode
   │
   ├─ _layout.tsx (Principal)
   ├─ index.tsx (Home)
   ├─ setup.tsx (Config OneDrive)
   └─ wallet.tsx (PDF Viewer)
```

---

## 🏗️ Arquitetura da Aplicação

### Fluxo de Dados

```
┌──────────────────────────────────────────────────────────────┐
│  PRIMEIRA INICIALIZAÇÃO                                      │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  1. Verificar AsyncStorage por 'pdfUrl'                     │
│          │                                                   │
│          ├─ SIM → Vai para HOME + Drawer habilitado         │
│          └─ NÃO → Vai para SETUP                            │
│                          │                                   │
│  2. Na tela SETUP:                                          │
│          │                                                   │
│          ├─ Usuário insere link OneDrive                    │
│          ├─ Valida link (onedrive/sharepoint)              │
│          └─ Salva em AsyncStorage                          │
│                                                               │
│  3. Redireciona para HOME                                   │
│                                                               │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│  USO POSTERIOR                                               │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  1. App inicia → Detecta pdfUrl em AsyncStorage             │
│  2. Vai direto para HOME                                    │
│  3. Usuário clica em Menu (☰)                               │
│  4. Drawer expande mostrando:                               │
│          - 🏠 Início                                         │
│          - 📄 Documentos (expansível)                       │
│             └─ 💳 Carteira Digital                          │
│  5. Clica em "Carteira Digital"                             │
│  6. Renderiza PDF Viewer com 2+ páginas                    │
│                                                               │
└──────────────────────────────────────────────────────────────┘
```

---

## 🧩 Componentes e Arquivos

```
app/ (Expo Router)
│
├─ _layout.tsx
│   │
│   ├─ ThemeProvider
│   ├─ Drawer Navigation
│   │   ├─ Screen: index (Home)
│   │   ├─ Screen: setup (Setup - Condicional)
│   │   └─ Screen: wallet (Wallet)
│   │
│   └─ Estado:
│       ├─ isFirstTime
│       ├─ loading
│       └─ AsyncStorage.getItem('pdfUrl')
│
├─ index.tsx (Home Screen)
│   │
│   ├─ ScrollView
│   ├─ Título
│   ├─ Subtitle
│   └─ InfoBox
│
├─ setup.tsx (Setup Screen)
│   │
│   ├─ TextInput (Link OneDrive)
│   ├─ Button (Salvar)
│   ├─ InfoBox (Instruções)
│   │
│   └─ Ações:
│       ├─ Validar link
│       ├─ Salvar em AsyncStorage
│       └─ Redirecionar para home
│
└─ wallet.tsx (Digital Wallet)
    │
    ├─ Header (Título + Botão Alterar)
    ├─ PDFViewer (react-native-pdf)
    ├─ Footer (Contador de páginas)
    │
    └─ Ações:
        ├─ Carregar PDF
        ├─ Tratamento de erros
        └─ Permitir alterar link
```

---

## 🔄 Fluxo de Navegação

```
START
  │
  ├─ Verificar AsyncStorage
  │   │
  │   ├─ Link salvo?
  │   │   ├─ SIM ────→ HOME
  │   │   │            │
  │   │   │            ├─ Menu > Documentos > Carteira Digital
  │   │   │            │  └─→ WALLET (PDF Viewer)
  │   │   │            │
  │   │   │            └─ Botão "Alterar Link"
  │   │   │               └─→ SETUP
  │   │   │
  │   │   └─ NÃO ────→ SETUP (Configuração)
  │   │               │
  │   │               ├─ Usuário insere link
  │   │               ├─ Clica "Salvar"
  │   │               └─→ HOME
  │   │
  │   └─ Loading... (Activity Indicator)
  │
  └─ Ready!
```

---

## 📦 Dependências Principais

```
Dependencies:
│
├─ React Native (Base Mobile)
│
├─ Navigation Stack:
│   ├─ @react-navigation/native
│   ├─ @react-navigation/drawer
│   ├─ react-native-gesture-handler
│   ├─ react-native-reanimated
│   └─ react-native-screens
│
├─ Storage:
│   └─ @react-native-async-storage/async-storage
│
├─ PDF Viewing:
│   └─ react-native-pdf
│
├─ HTTP Client:
│   └─ axios
│
└─ Expo:
    ├─ expo
    └─ expo-router
```

---

## 🎨 Interface Visual

### Estrutura de Telas

```
┌─────────────────────────────────────────────────────────┐
│                   HOME SCREEN                           │
├─────────────────────────────────────────────────────────┤
│  ☰  Bem-vindo à Carteira Digital      [Menu Button]    │
├─────────────────────────────────────────────────────────┤
│                                                         │
│              [Bem-vindo à Carteira Digital]             │
│                                                         │
│         Acesse seus documentos pelo menu lateral        │
│                                                         │
│         ┌────────────────────────────────────┐         │
│         │ O que você pode fazer:             │         │
│         │ 📄 Acessar seus documentos        │         │
│         │ 💳 Visualizar carteira            │         │
│         │ 🔗 Gerenciar links                │         │
│         └────────────────────────────────────┘         │
│                                                         │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                 DRAWER MENU                             │
├─────────────────────────────────────────────────────────┤
│  [CARTEIRA DIGITAL]                                     │
│                                                         │
│  ┌─ 🏠 Início                                          │
│  │                                                     │
│  ├─ 📄 Documentos  ▼                                   │
│  │   └─ 💳 Carteira Digital                          │
│  │                                                     │
│  └─ ⚙️ Configuração (Primeira vez)                     │
│                                                         │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│              DIGITAL WALLET (PDF VIEWER)                │
├──────────────── Carteira Digital ─── Alterar Link ─────┤
│                                                         │
│  ┌───────────────────────────────────────────────────┐ │
│  │                                                   │ │
│  │            [PDF PAGE 1]                          │ │
│  │            [PAGE CONTENT]                        │ │
│  │                                                   │ │
│  │                                                   │ │
│  │                                                   │ │
│  │                                                   │ │
│  │                                                   │ │
│  └───────────────────────────────────────────────────┘ │
│                                                         │
├─────────────────────────────────────────────────────────┤
│                 Total de páginas: 2                     │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│               SETUP SCREEN (PRIMEIRA VEZ)               │
├─────────────────────────────────────────────────────────┤
│                                                         │
│      Configurar Carteira Digital                        │
│                                                         │
│   Por favor, insira o link do OneDrive:                │
│                                                         │
│   ┌────────────────────────────────────────────────┐  │
│   │ Cole aqui o link do OneDrive                  │  │
│   │                                                │  │
│   │                                                │  │
│   └────────────────────────────────────────────────┘  │
│                                                         │
│           ┌──────────────────────────┐                │
│           │    Salvar Link      →    │                │
│           └──────────────────────────┘                │
│                                                         │
│   ┌────────────────────────────────────────────────┐  │
│   │ Como obter o link:                             │  │
│   │ 1. Abra no OneDrive                            │  │
│   │ 2. Clique em "Compartilhar"                   │  │
│   │ 3. Copie o link                                │  │
│   │ 4. Cole acima                                  │  │
│   └────────────────────────────────────────────────┘  │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## 🔌 Integração OneDrive

```
User's OneDrive
      │
      └─ File.pdf (Compartilhado)
             │
             └─ Link: https://onedrive.live.com/...
                    │
         ┌──────────┴──────────┐
         │                     │
    Usuário insere         App valida
    no setup.tsx               │
         │                     ├─ Detecta domínio
         │                     ├─ Adiciona ?download=1
         │                     └─ Salva em AsyncStorage
         │                     │
         ├─ Clica              └─ Carrega PDF
         │ "Salvar"
         │                  React Native PDF
         └─→ AsyncStorage   Viewer exibe
             getItem:       com zoom/scroll
             'pdfUrl'
```

---

## 📊 Estado Global

```
AsyncStorage
│
├─ Key: 'pdfUrl'
│  ├─ Value: 'https://...' (URL do OneDrive)
│  └─ Persistido entre sessões
│
└─ Verificado em:
   ├─ _layout.tsx (ao iniciar)
   ├─ setup.tsx (após salvar)
   └─ wallet.tsx (ao abrir)
```

---

## 🚦 Ciclo de Vida

```
┌─────────────────────────────────────┐
│    App Initialization               │
│    (RootLayout - _layout.tsx)       │
└──────────────┬──────────────────────┘
               │
        ┌──────▼───────┐
        │ Loading = ON │
        └──────┬───────┘
               │
        ┌──────▼──────────────┐
        │ Check AsyncStorage  │
        │ getItem('pdfUrl')   │
        └──────┬──────────────┘
               │
     ┌─────────┴─────────┐
     │                   │
 pdfUrl      ┌─ null ─┐
   exists    │        │
     │       └────────┘
     │           │
  YES│           │NO
     │       Setup Screen
     │      (setup.tsx)
     │           │
  Home       User Input
  Screen      Link
     │      ┌─────────┐
     │      │ Validate│
     │      └────┬────┘
     │           │
     │       Save to
     │      AsyncStorage
     │           │
     └───────┬───┘
             │
      Home Screen
       Ready!
```

---

## 🔐 Segurança e Dados

```
User Device
    │
    ├─ AsyncStorage
    │   └─ pdfUrl: String (Encrypted by OS)
    │
    ├─ Network
    │   └─ HTTPS only
    │
    └─ PDF Cache
        └─ React Native PDF handle
```

---

## ✨ Fluxo de Funcionalidades

```
Menu Lateral (Drawer)
    │
    ├─ 🏠 Início
    │   └─ HomeScreen (index.tsx)
    │
    ├─ 📄 Documentos [Expandível]
    │   └─ 💳 Carteira Digital
    │       └─ DigitalWalletScreen (wallet.tsx)
    │           └─ PDF Viewer
    │               ├─ Load PDF
    │               ├─ Display Pages
    │               ├─ Show Error if needed
    │               └─ Alterar Link Button
    │
    └─ ⚙️ Configuração (1ª vez)
        └─ SetupScreen (setup.tsx)
            ├─ TextInput
            ├─ Validation
            ├─ Save to Storage
            └─ Redirect to Home
```

---

## 🎯 Resumo da Arquitetura

| Componente       | Arquivo       | Responsabilidade                 |
| ---------------- | ------------- | -------------------------------- |
| Layout Principal | `_layout.tsx` | Drawer + Routing + Initial Check |
| Home             | `index.tsx`   | Boas-vindas + Instruções         |
| Setup            | `setup.tsx`   | Configuração OneDrive            |
| Wallet           | `wallet.tsx`  | Visualizador PDF                 |

---

**Desenvolvido com ❤️ em React Native + Expo + TypeScript**

_Toda a arquitetura otimizada para performance e UX!_
