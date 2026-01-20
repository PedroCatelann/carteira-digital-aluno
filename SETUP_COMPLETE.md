# 📱 Carteira Digital - React Native App

## ✅ O Que Foi Desenvolvido

Seu aplicativo React Native **Carteira Digital** foi criado com sucesso! Aqui está tudo que foi implementado:

### 🎯 Funcionalidades Principais

1. **Menu Lateral Expansível (Drawer Navigation)**
   - Menu lateral deslizável com navegação intuitiva
   - Ícone de menu no header para fácil acesso

2. **Seção Documentos com Item Expandível**
   - Clique em "📄 Documentos" para expandir/fechar
   - Subitens listados dinamicamente

3. **Opção Carteira Digital**
   - Dentro de Documentos, encontre "💳 Carteira Digital"
   - Ao clicar, renderiza o PDF de 2 páginas

4. **Visualizador de PDF**
   - Suporte para PDFs com múltiplas páginas
   - Indicador de quantidade total de páginas
   - Controle de navegação entre páginas

5. **Integração com OneDrive**
   - Links do OneDrive automaticamente processados
   - Suporte para links de compartilhamento público
   - Conversão automática para URLs de download

6. **Configuração Inicial**
   - Na primeira inicialização, solicita o link do PDF
   - Interface clara com instruções passo a passo
   - Validação básica do link

7. **Armazenamento Local**
   - Link salvo em AsyncStorage
   - Persiste entre sessões
   - Possibilidade de atualizar o link a qualquer momento

---

## 📁 Estrutura do Projeto

```
cartao-digital/
├── app/
│   ├── _layout.tsx          ← Layout principal com Drawer Navigation
│   ├── index.tsx            ← Tela Inicial (Home)
│   ├── setup.tsx            ← Configuração do Link OneDrive
│   ├── wallet.tsx           ← Visualizador de PDF
│   ├── (tabs)/              ← Templates de abas (não utilizado)
│   └── modal.tsx            ← Template modal (não utilizado)
├── package.json             ← Dependências do projeto
├── app.json                 ← Configuração Expo
├── tsconfig.json            ← Configuração TypeScript
├── README.md                ← README padrão
├── README_APP.md            ← Documentação da app
├── USAGE_GUIDE.md           ← Guia de uso
└── .vscode/
    └── tasks.json           ← Task para iniciar o projeto
```

---

## 🚀 Como Começar

### 1. Instalar Dependências (já feito)

```bash
npm install
```

### 2. Iniciar o Aplicativo

**Opção A - Expo Go (Mais Rápido)**

```bash
npm start
```

Escaneie o código QR com o app Expo Go no seu telefone.

**Opção B - Android**

```bash
npm run android
```

**Opção C - iOS**

```bash
npm run ios
```

**Opção D - Web**

```bash
npm run web
```

### 3. Primeira Configuração

1. O aplicativo abrirá na tela de configuração
2. Obtenha um link do OneDrive:
   - Abra seu PDF no OneDrive
   - Clique em "Compartilhar"
   - Copie o link
3. Cole o link no campo de texto
4. Clique em "Salvar Link"
5. Pronto! Seu PDF será carregado

---

## 📦 Dependências Principais Instaladas

```
@react-navigation/drawer    - Menu lateral
@react-navigation/native    - Base de navegação
react-native-gesture-handler - Gestos
react-native-reanimated     - Animações
react-native-pdf            - Visualizador de PDF
@react-native-async-storage/async-storage - Armazenamento local
axios                       - HTTP client
expo-router                 - Roteamento nativo
```

---

## 🎨 Interface

### Telas do Aplicativo

1. **Tela de Início**
   - Boas-vindas
   - Instruções básicas
   - Acesso ao menu lateral

2. **Tela de Configuração (Setup)**
   - Campo de entrada para link OneDrive
   - Instruções passo a passo
   - Validação de link
   - Botão para salvar

3. **Tela Carteira Digital**
   - Visualizador de PDF em tela cheia
   - Indicador de páginas
   - Botão "Alterar Link"
   - Navegação automática entre páginas

---

## 🔑 Funcionalidades Especiais

### Menu Lateral (Drawer)

- Acesso em qualquer tela com ícone de menu
- Seção "Documentos" expansível com ícone de seta
- Subitens animados

### Gerenciamento de Link

- Armazenado localmente via AsyncStorage
- Pode ser alterado clicando em "Alterar Link" na Carteira Digital
- Validação automática de links OneDrive

### Processamento de PDF

- Links convertidos automaticamente para modo download
- Suporte para múltiplas páginas
- Indicador de progresso de carregamento
- Tratamento de erros com orientações

---

## 🔧 Configuração do OneDrive

O aplicativo aceita links dos seguintes formatos:

- `https://1drv.ms/...` (links curtos)
- `https://onedrive.live.com/...` (links de visualização)
- `https://*.sharepoint.com/...` (links de SharePoint)

### Para obter o link:

1. Abra o arquivo no OneDrive
2. Clique em "Compartilhar" (canto superior direito)
3. Selecione "Copiar link"
4. Cole no campo do aplicativo

---

## 🐛 Debugging

### Em Caso de Problemas

**PDF não carrega:**

- Verifique se o link é válido
- Certifique-se de que o arquivo é acessível
- Tente "Alterar Link" e use um novo link

**Aplicativo não inicia:**

```bash
npm install  # Reinstale dependências
npm start -- --clear  # Limpe cache
```

**Erro de permissões (Android):**

- Conceda permissões quando solicitado
- Teste em um dispositivo ou emulador

---

## 💡 Dicas de Uso

1. **Primeiro Link**: Escolha um PDF pequeno (< 50MB) para testar
2. **Links Curtos**: Use links 1drv.ms para URLs mais simples
3. **Compartilhamento**: Certifique-se de que o link é público
4. **Atualizar**: Clique em "Alterar Link" para trocar o PDF
5. **Offline**: O PDF será exibido após primeiro carregamento

---

## 📝 Próximos Passos (Sugestões)

- [ ] Adicionar ícone personalizado
- [ ] Implementar busca dentro do PDF
- [ ] Adicionar zoom e rotação de páginas
- [ ] Suporte para múltiplos PDFs
- [ ] Dark mode
- [ ] Compartilhamento de PDF
- [ ] Download local do PDF

---

## ✨ Resumo

Você agora tem um **aplicativo React Native completo** com:
✅ Menu lateral expansível
✅ Navegação intuitiva
✅ Visualizador de PDFs
✅ Integração OneDrive
✅ Armazenamento local
✅ Interface responsiva
✅ Sem erros de lint

**Tudo pronto para usar!** 🎉

Para iniciar: `npm start`

---

**Documentação completa em:**

- `README_APP.md` - Documentação técnica
- `USAGE_GUIDE.md` - Guia de uso

**Desenvolvido com ❤️ usando React Native, Expo e TypeScript**
