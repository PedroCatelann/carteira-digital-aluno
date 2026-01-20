# Guia de Uso - Carteira Digital

## 🎯 Início Rápido

### 1. Instalar dependências

```bash
npm install
```

### 2. Iniciar o aplicativo

```bash
npm start
```

### 3. Executar em diferentes plataformas

- **Android**: `npm run android`
- **iOS**: `npm run ios`
- **Web**: `npm run web`

---

## 📱 Como Usar o Aplicativo

### Primeira Vez

1. Abra o aplicativo
2. Você verá a tela de configuração
3. Obtenha um link do OneDrive:
   - Abra o arquivo no OneDrive
   - Clique em "Compartilhar"
   - Copie o link de compartilhamento
4. Cole o link no campo do aplicativo
5. Clique em "Salvar Link"

### Navegação Regular

1. Use o **menu lateral** (⭐ ícone de menu)
2. Expanda **Documentos** clicando nela
3. Clique em **Carteira Digital** para visualizar o PDF

### Mudar o Link do PDF

- Dentro da Carteira Digital, clique em "Alterar Link"
- Selecione "Alterar" para reconfigur

---

## ✅ Funcionalidades Implementadas

✔️ Menu lateral expansível
✔️ Item "Documentos" com subitens
✔️ Opção "Carteira Digital"
✔️ Visualização de PDFs de múltiplas páginas
✔️ Integração com OneDrive
✔️ Configuração na primeira inicialização
✔️ Armazenamento local do link
✔️ Interface responsiva

---

## 📖 Estrutura dos Arquivos

```
app/
├── _layout.tsx       - Configuração principal com Drawer Navigation
├── index.tsx         - Tela inicial do aplicativo
├── setup.tsx         - Tela de configuração do link OneDrive
└── wallet.tsx        - Tela de visualização do PDF

package.json          - Dependências e scripts
app.json             - Configuração do Expo
```

---

## 🔧 Dependências Principais

- **expo-router** - Sistema de roteamento nativo
- **@react-navigation/drawer** - Menu lateral
- **react-native-pdf** - Visualizador de PDFs
- **@react-native-async-storage/async-storage** - Armazenamento local

---

## 🐛 Dicas de Troubleshooting

### O PDF não carrega

- Verifique se o link é válido
- Confirm que o arquivo é acessível publicamente
- Tente usar um link diferente do OneDrive

### Aplicativo não inicia

- Delete `node_modules` e faça `npm install` novamente
- Limpe o cache do Expo: `expo start --clear`
- Verifique se o Node.js está atualizado

### Problema na primeira inicialização

- O aplicativo detecta automaticamente se é a primeira vez
- Se não funcionar, remova o item armazenado:
  ```bash
  # No console do seu device durante o desenvolvimento
  AsyncStorage.removeItem('pdfUrl')
  ```

---

## 📝 Notas Importantes

1. **Links do OneDrive**: O aplicativo funciona com links de compartilhamento público
2. **Permissões**: Em Android, pode ser necessário conceder permissões de armazenamento
3. **Modo Offline**: O PDF será exibido apenas se foi carregado com sucesso uma vez
4. **HTTPS**: O link deve usar HTTPS

---

**Desenvolvido com ❤️ usando React Native e Expo**
