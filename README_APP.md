# Carteira Digital

Um aplicativo React Native para acessar e visualizar documentos em PDF armazenados no OneDrive.

## ✨ Funcionalidades

- 📱 Interface mobile com menu lateral expansível
- 📄 Menu de Documentos com opção de Carteira Digital
- 💳 Visualização de PDFs com suporte a múltiplas páginas
- 🔗 Integração com links do OneDrive
- 💾 Armazenamento local do link do PDF
- ⚙️ Configuração inicial simplificada

## 🚀 Tecnologias Utilizadas

- **React Native** - Framework para desenvolvimento mobile
- **Expo Router** - Sistema de roteamento nativo
- **React Navigation** - Navegação com drawer (menu lateral)
- **react-native-pdf** - Visualizador de PDFs
- **AsyncStorage** - Armazenamento local de dados
- **Axios** - Cliente HTTP

## 📋 Pré-requisitos

- Node.js (v16 ou superior)
- npm ou yarn
- Expo CLI (instalação global recomendada)
- Um link compartilhado de PDF no OneDrive

## 🔧 Instalação

1. **Clonar o repositório**

   ```bash
   cd cartao-digital
   ```

2. **Instalar dependências**

   ```bash
   npm install
   ```

3. **Configurar variáveis de ambiente (opcional)**
   - Crie um arquivo `.env` se necessário

## 🎯 Como Usar

### Primeira Inicialização

1. Inicie o aplicativo:

   ```bash
   npm start
   ```

2. Escaneie o código QR com o Expo Go no seu telefone ou selecione a plataforma desejada:
   - Android: `npm run android`
   - iOS: `npm run ios`
   - Web: `npm run web`

3. Na primeira execução, você será solicitado a inserir um link do OneDrive para o PDF

4. **Obter o link do OneDrive:**
   - Abra o arquivo no OneDrive
   - Clique em "Compartilhar"
   - Selecione "Copiar link"
   - Cole o link na tela de configuração do aplicativo

### Navegação

- Use o **menu lateral** para navegar entre as seções
- Clique em **"Documentos"** para expandir o menu de documentos
- Selecione **"Carteira Digital"** para visualizar o PDF

### Alterar o Link do PDF

Dentro da tela de Carteira Digital, clique no botão **"Alterar Link"** para configurar um novo PDF.

## 📱 Estrutura do Projeto

```
cartao-digital/
├── app/
│   ├── _layout.tsx          # Layout principal com drawer navigation
│   ├── index.tsx            # Tela inicial
│   ├── setup.tsx            # Tela de configuração de link
│   └── wallet.tsx           # Tela de visualização do PDF
├── src/
├── package.json
└── README.md
```

## ⚙️ Configuração do Link do OneDrive

Para que o aplicativo funcione corretamente, você precisa de um link compartilhado do OneDrive. O aplicativo aceita:

- Links de visualização do OneDrive
- Links do SharePoint
- Links curtos (1drv.ms)

### Dica Importante

O aplicativo automaticamente adiciona `?download=1` ao link para permitir a visualização em modo fullscreen quando necessário.

## 🐛 Troubleshooting

### PDF não carrega

- Verifique se o link é válido e compartilhado publicamente
- Certifique-se de ter permissão de acesso ao arquivo
- Tente atualizar o link através do botão "Alterar Link"

### Erro na primeira inicialização

- Limpe o cache do aplicativo
- Desinstale e reinstale o app
- Verifique a conexão com a internet

## 📝 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

## 🤝 Contribuindo

Sinta-se à vontade para abrir issues e pull requests para melhorias!

---

**Desenvolvido com ❤️ usando React Native e Expo**
