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

---

Melhorias adicionadas (UI interativa)

- Botões na página: "Usar dados falsos" e "Carregar do DB (Data API)" — permitem testar localmente e preparar a troca para dados reais.
- `app.js` agora tem funções de renderização e pontos claros para colar as explicações do Copilot.
- Adicionadas recomendações para criar `.env` (local) e não comitar segredos.

Arquivos novos importantes

- `.gitignore` — já sugerido; inclua nele o `.env` para não subir segredos.
- `.env.example` — arquivo sem segredos para compartilhar a estrutura esperada.

Serverless / Endpoint seguro

Adicionei um endpoint serverless para ser usado na Vercel: `api/get-restaurants.js`.
Ele busca dados na MongoDB Data API usando as variáveis de ambiente `API_URL` e `API_KEY` que você deve configurar no painel da Vercel (Environment Variables).

Como testar localmente:
- Se você não tiver `API_URL` e `API_KEY` locais, o endpoint retornará dados fake automaticamente.
- Para uso real, cadastre `API_URL` e `API_KEY` nas Environment Variables da Vercel (e marque para `staging` e `production` conforme instruções da atividade).

Header importante: o endpoint faz uma requisição POST para a Data API com um corpo de exemplo. Dependendo do formato do seu banco/coleção, ajuste `dataSource`, `database` e `collection` no arquivo `api/get-restaurants.js`.

Como usar (resumo rápido)

1. Criar a branch `staging`:
```powershell
git checkout -b staging
```
2. Abrir o projeto no editor e, em `app.js`, pedir ao Copilot para explicar cada classe/metodo. Cole as respostas como comentários perto das classes (ex.: "// Copilot: ...").
3. Testar localmente abrindo `index.html` no navegador e clicando em "Usar dados falsos".
4. Commit, push e criar PR para `main` com a descrição: "Esta é a V1 do projeto, pronta para deploy em staging".

Se quiser, posso gerar os comandos `gh` para criar Issues automaticamente (você executa no seu PowerShell). Deseja isso agora?
