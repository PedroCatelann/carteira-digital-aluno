# PDFs Assets

Para adicionar PDFs nesta pasta, coloque os arquivos `.pdf` aqui.

Exemplo de arquivos esperados:

- `documento.pdf` - Documento padrão
- `carteira.pdf` - Carteira digital

## Como importar em wallet.tsx

```typescript
const PDF_MAP: { [key: string]: any } = {
  documento: require("../assets/documents/documento.pdf"),
  carteira: require("../assets/documents/carteira.pdf"),
};
```

Os arquivos PDF serão automaticamente incluídos no bundle do app quando você fazer build ou usar Expo.
