# sattwa-2

Nova proposta de site institucional da **Sattwa Indústria**, implementada em HTML, CSS e JavaScript puro (sem dependências ou etapa de build).

## Como abrir

Abra o `index.html` diretamente no navegador. Para servir localmente:

```bash
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Estrutura

```
index.html   # página completa (layout, estilos e interatividade)
images/      # logo e fotografias institucionais usadas no layout
```

As imagens foram reaproveitadas do projeto Sattwa existente e renomeadas para os caminhos esperados pelo HTML. O formulário de contato não envia dados pelo site: ele abre o aplicativo de e-mail com a mensagem preenchida para `vendas@sattwaindustria.com.br`.
