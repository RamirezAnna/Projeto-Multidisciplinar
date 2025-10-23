// app.js - Estruturas POO geradas com Copilot

/*
  AQUI: cole as explicações que o Copilot der para cada classe/método.
  Exemplo:
  // Copilot: O 'constructor' é um método especial que é executado quando uma instância é criada...

  Essas explicações devem ficar como comentários próximos às classes que elas explicam.
*/

class Restaurante {
  constructor(nome, endereco) {
    this.nome = nome
    this.endereco = endereco
    this.cardapio = [] // array de instâncias de Prato
  }

  adicionarPrato(prato) {
    this.cardapio.push(prato)
  }

  listarPratos() {
    return this.cardapio
  }

  render() {
    const el = document.createElement('div')
    el.className = 'card'
    el.innerHTML = `
      <h2>${this.nome}</h2>
      <small>${this.endereco}</small>
      <h3>Cardápio</h3>
      <ul>
        ${this.cardapio.map(p => `<li>${p.nome} - R$ ${p.preco.toFixed(2)}</li>`).join('')}
      </ul>
    `
    return el
  }
}

// Copilot: explique por que usamos 'this' nos métodos acima e cole a resposta aqui.

class Prato {
  constructor(nome, preco, ingredientes = []) {
    this.nome = nome
    this.preco = preco
    this.ingredientes = ingredientes
  }

  adicionarIngrediente(ing) {
    this.ingredientes.push(ing)
  }

  descricao() {
    return `${this.nome} - Ingredientes: ${this.ingredientes.join(', ')}`
  }
}

class Artista {
  constructor(nome, genero) {
    this.nome = nome
    this.genero = genero
    this.musicas = []
  }

  adicionarMusica(m) {
    this.musicas.push(m)
  }

  topTracks() {
    return this.musicas.slice(0,5)
  }
}

class Musica {
  constructor(titulo, duracao, album = '') {
    this.titulo = titulo
    this.duracao = duracao // em segundos
    this.album = album
  }

  duracaoFormatada() {
    const min = Math.floor(this.duracao / 60)
    const sec = this.duracao % 60
    return `${min}:${sec.toString().padStart(2,'0')}`
  }
}

// --- LÓGICA DE UI E INTERATIVIDADE ---
const container = document.getElementById('restaurantes')
const empty = document.getElementById('empty')
const statusEl = document.getElementById('status')

function setStatus(text){
  statusEl.textContent = text
}

function clearContainer(){
  container.innerHTML = ''
}

function renderRestaurantes(list){
  clearContainer()
  if(!list || list.length === 0){
    empty.style.display = 'block'
    return
  }
  empty.style.display = 'none'
  list.forEach(r => container.appendChild(r.render()))
}

// Função que retorna dados falsos (para desenvolvimento offline)
function loadFakeData(){
  setStatus('Usando dados locais')
  const r1 = new Restaurante('Cantina do Bairro', 'Rua A, 123')
  const p1 = new Prato('Lasanha', 35.5, ['massa', 'queijo', 'molho'])
  const p2 = new Prato('Salada', 18.0, ['alface', 'tomate', 'azeite'])
  r1.adicionarPrato(p1)
  r1.adicionarPrato(p2)
  renderRestaurantes([r1])
}

// Função que fará fetch na Data API do MongoDB (usar na Vercel)
async function loadFromApi(){
  setStatus('Carregando do Data API...')
  try{
    // Chamada ao endpoint serverless seguro criado em /api/get-restaurants
    const res = await fetch('/api/get-restaurants')
    const payload = await res.json()
    if(!payload || !payload.ok){
      setStatus('Nenhum dado disponível: ' + (payload && payload.error ? payload.error : 'resposta inválida'))
      return
    }

    // Esperamos payload.data ser um array de restaurantes com a forma:
    // { nome, endereco, cardapio: [ { nome, preco, ingredientes } ] }
    const data = payload.data || []
    const restaurantes = data.map(r => {
      const rest = new Restaurante(r.nome || r.name || 'Sem nome', r.endereco || r.address || '')
      const itens = r.cardapio || r.cardapio || r.menu || []
      itens.forEach(it => rest.adicionarPrato(new Prato(it.nome || it.name, Number(it.preco || it.price || 0), it.ingredientes || it.ingredients || [])))
      return rest
    })

    renderRestaurantes(restaurantes)
    setStatus('Dados carregados com sucesso')
  }catch(err){
    console.error(err)
    setStatus('Erro ao carregar do Data API (ver console)')
  }
}

// Hooks dos botões
document.getElementById('btn-fake').addEventListener('click', ()=>{ loadFakeData() })
document.getElementById('btn-fetch').addEventListener('click', ()=>{ loadFromApi() })

// Inicialização mínima
empty.style.display = 'block'
setStatus('Pronto')

// Observação: cole aqui os comentários/respostas do Copilot para cada classe/método conforme exigido pela atividade.
