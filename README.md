# Projeto Multidisciplinar - Instruções Rápidas

Este repositório contém os arquivos-base para a Semana 1: POO auditada por IA e fluxo de branches.

Arquivos adicionados:
- `index.html` - Página principal mínima
- `style.css` - Estilos básicos
- `app.js` - Classes POO geradas com o Copilot + local para colar as explicações do Copilot

Passos recomendados (PowerShell):

1) Criar branch `staging` e trocar para ela:
```powershell
git checkout -b staging
```

2) Trabalhar no código localmente. Peça ao Copilot para gerar/explicar classes e cole as respostas como comentários no `app.js`.

3) Adicionar, commitar e enviar para o remoto:
```powershell
git add .
git commit -m "Week1: estrutura + classes POO com comentários do Copilot"
git push origin staging
```

4) No GitHub: criar um Pull Request de `staging` → `main`. NÃO faça merge ainda.

Templates para Issues (copiar/colar no GitHub Issues):

Issue: HTML/CSS base
- Título: "Criar estrutura HTML/CSS base"
- Descrição: "Criar `index.html` e `style.css` com a estrutura inicial do projeto. Incluir header, seção principal e container para exibir restaurantes."
- Labels: enhancement, frontend

Issue: Modelagem POO
- Título: "Modelar classes POO: Restaurante, Prato, Artista, Musica"
- Descrição: "Gerar classes em `app.js` usando o Copilot. Para cada classe/método complexo, usar o Copilot Chat para explicar e colar essas explicações como comentários no código."
- Labels: enhancement, backend

Issue: Banco de Dados (MongoDB Atlas)
- Título: "Configurar MongoDB Atlas e Data API"
- Descrição: "Criar conta no Atlas, cluster, usuário, whitelist do IP (0.0.0.0/0 para testes) e criar Data API. Anotar `API_URL` e `API_KEY`."
- Labels: database, infra

Issue: Deploy na Vercel
- Título: "Configurar Vercel e deploy em staging"
- Descrição: "Importar repositório para Vercel, manter `main` como Production Branch, adicionar Environment Variables (API_URL, API_KEY) e verificar Preview Deployments para `staging`."
- Labels: infra, deployment

Se quiser, posso também criar esses arquivos diretamente no repositório remoto (abrir e criar Issues via GitHub). Deseja que eu só deixe os templates aqui ou que eu tente criar as Issues automaticamente? (Se quiser que eu crie Issues, precisarei de acesso/tokens — você pode me orientar a executar os comandos locais ou eu posso gerar os curl/gh commands que você rodará no seu terminal.)
