<img src="og-cover.png" alt="Capa do Advog.IA Segurança" width="100%" />

# Advog.IA Segurança — Portfólio Executivo

Site estático da frente **Camada Anticorrupção & Segurança** do projeto **Advog.IA (LexMind)** (Residência SiDi / PECE Poli-USP), de **Idarlan Rogerio Dias Magalhaes — AI Security Engineer**.

## Estrutura dos Arquivos

- `index.html` — Estrutura semântica, cabeçalho executivo, navegação fixa, metadados Open Graph e seções.
- `styles.css` — Tema branco quente (`#f8f6f1`), acentos verde-esmeralda e dourado/âmbar, layout responsivo até `~1600px` e estilos limpos de impressão (`@media print`).
- `data.js` — Fonte única de dados (pilares, entregas/gates, as **57 propostas em 14 documentações**, Top 5, 10 riscos, checklist LGPD, 5 perguntas abertas e equipe).
- `app.js` — Renderização dinâmica, gráficos calculados automaticamente a partir de `data.js` (donut por prioridade e barras por documentação), filtro por prioridade e busca por texto.
- `og-cover.png` — Imagem de pré-visualização para compartilhamento (WhatsApp / e-mail / Open Graph).

## Como atualizar o conteúdo depois

1. Edite apenas o arquivo `data.js` (para alterar status de cards, prioridades, perguntas abertas ou adicionar itens) ou a data no rodapé em `index.html`.
2. Os gráficos e contadores (total de propostas, altas/médias/baixas, riscos e barra de progresso LGPD) são recalculados automaticamente pelo `app.js`.
3. Publique as alterações no GitHub Pages:

```powershell
git add .
git commit -m "Atualiza conteudo de seguranca Advog.IA"
git push
```

Em cerca de 1 minuto o link público no GitHub Pages reflete automaticamente a nova versão.
