# 🧪 Guia de Testes - Links OneDrive

## 📝 Formato de Links Aceitos

O aplicativo aceita os seguintes formatos de links do OneDrive:

### ✅ Links Válidos

1. **Link Curto (1drv.ms)**

   ```
   https://1drv.ms/b/s!ABC123DEF456GHI789
   ```

2. **Link de Visualização**

   ```
   https://onedrive.live.com/embed?resid=ABC123!456&authkey=ABC123
   ```

3. **Link do SharePoint**
   ```
   https://company.sharepoint.com/sites/team/Shared%20Documents/document.pdf
   ```

---

## 🔧 Como Gerar um Link de Teste

### Passo 1: Preparar o PDF

1. Abra seu PDF no OneDrive
2. Certifique-se de que é um PDF válido com 2+ páginas

### Passo 2: Gerar o Link

1. Clique no botão de menu do arquivo (⋯)
2. Selecione "Compartilhar" ou "Get Link"
3. Escolha "Qualquer pessoa com o link pode exibir"
4. Copie o link

### Passo 3: Testar no Aplicativo

1. Inicie o aplicativo com `npm start`
2. Cole o link no campo de configuração
3. Clique em "Salvar Link"
4. O PDF deve carregar na tela "Carteira Digital"

---

## 📊 Checklist de Validação

Ao testar com um novo link, verifique:

- [ ] Link é válido e não expirou
- [ ] PDF tem 2+ páginas
- [ ] Arquivo é acessível (não privado)
- [ ] Conexão com internet está ativa
- [ ] Aplicativo detecta corretamente o número de páginas
- [ ] Botão "Alterar Link" funciona
- [ ] Link persiste após fechar o app
- [ ] PDF é visualizável em tela cheia

---

## 🎯 Cenários de Teste

### Teste 1: Configuração Inicial

1. Limpe o armazenamento do app
2. Inicie o app
3. Deve aparecer tela de configuração ✓
4. Insira um link válido
5. Deve ir para Home após salvar ✓

### Teste 2: Persistência

1. Feche o aplicativo
2. Reabra-o
3. Deve ir direto para Home (não pedir link novamente) ✓
4. Clique em "Carteira Digital"
5. O PDF anterior deve carregar ✓

### Teste 3: Menu Lateral

1. Abra o app
2. Deslize para direita ou clique no ícone de menu
3. Deve abrir drawer ✓
4. Clique em "Documentos"
5. Deve expandir mostrando "Carteira Digital" ✓

### Teste 4: Alteração de Link

1. Dentro de "Carteira Digital"
2. Clique em "Alterar Link"
3. Selecione "Alterar"
4. Deve voltar para tela de configuração ✓
5. Insira um novo link
6. Novo PDF deve carregar ✓

### Teste 5: Tratamento de Erros

1. Tente usar um link inválido
2. Deve mostrar mensagem de erro ✓
3. Clique "Tentar Novamente"
4. Deve permitir recarregar ✓

---

## 🐛 Problemas Comuns e Soluções

### Erro: "PDF não carrega"

**Causa:** Link inválido ou arquivo não acessível
**Solução:**

- Verifique se o link é público
- Tente gerar um novo link
- Confirme que o arquivo ainda existe

### Erro: "Link expirou"

**Causa:** OneDrive removeu permissões de compartilhamento
**Solução:**

- Regenere o link
- Compartilhe novamente o arquivo

### Erro: "Sem conexão"

**Causa:** Sem internet
**Solução:**

- Conecte à internet
- Clique "Tentar Novamente"

### PDF não mostra páginas

**Causa:** PDF pode estar corrompido ou muito grande
**Solução:**

- Tente com outro PDF
- Teste com PDF < 50MB

---

## 📈 Relatório de Teste Recomendado

Ao testar em diferentes dispositivos, documente:

```markdown
## Teste em [Dispositivo]

- Data: [XX/XX/XXXX]
- Versão Android/iOS: [X.X]
- Tamanho do PDF: [XX MB]
- Número de páginas: [X]

Testes Realizados:

- [ ] Configuração inicial
- [ ] Carregamento do PDF
- [ ] Navegação do menu
- [ ] Alteração de link
- [ ] Performance
- [ ] Compatibilidade

Observações:
[...]
```

---

## 🔐 Segurança dos Links

### ⚠️ Importante

- Links do OneDrive podem conter dados sensíveis
- Nunca compartilhe links de arquivos privados
- Use apenas links de "qualquer pessoa"
- Revogue acesso quando necessário

---

## 💡 Dicas de Produção

1. **Validate Links Server-Side**
   - Considere validar links no seu servidor
   - Implemente cache de PDFs

2. **Offline Support**
   - Salve PDFs localmente após download
   - Implemente fallback offline

3. **Monitoring**
   - Acompanhe erros de carregamento
   - Registre estatísticas de uso

4. **Optimization**
   - Comprima PDFs quando possível
   - Implemente pagination para PDFs grandes

---

## 📚 Recursos Adicionais

- [OneDrive Sharing API](https://docs.microsoft.com/onedrive/share-folders)
- [PDF Embed API](https://docs.microsoft.com/graph/pdf-embeddings)
- [React Native PDF Docs](https://github.com/wonday/react-native-pdf)

---

**Feliz testando! 🧪**

Para mais informações, consulte `README_APP.md`
