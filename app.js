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
    // Cria card do restaurante com abas de categoria
    const el = document.createElement('div')
    el.className = 'card'

    const header = document.createElement('div')
    header.className = 'rest-header'
    const info = document.createElement('div')
    info.className = 'rest-info'
    const h3 = document.createElement('h3')
    h3.textContent = this.nome
    const small = document.createElement('small')
    small.textContent = this.endereco
    info.appendChild(h3)
    info.appendChild(small)
    header.appendChild(info)

    el.appendChild(header)

    // Determina categorias disponíveis (sempre inclui 'Todos')
    const categories = Array.from(new Set(this.cardapio.map(p => p.categoria || 'Pratos')))
    if(!categories.includes('Todos')) categories.unshift('Todos')

    const tabs = document.createElement('div')
    tabs.className = 'tabs'
    categories.forEach((cat, idx) => {
      const b = document.createElement('button')
      b.className = 'tab-btn' + (idx === 0 ? ' active' : '')
      b.textContent = cat
      b.dataset.category = cat
      tabs.appendChild(b)
    })
    el.appendChild(tabs)

    const list = document.createElement('div')
    list.className = 'menu-list'
    el.appendChild(list)

    // Função que popula a lista com itens da categoria selecionada
    function renderItems(category){
      list.innerHTML = ''
      let items = this.cardapio || []
      if(category && category !== 'Todos'){
        items = items.filter(i => (i.categoria || 'Pratos') === category)
      }
      if(items.length === 0){
        const empty = document.createElement('div')
        empty.className = 'empty'
        empty.textContent = 'Nenhum item nesta categoria.'
        list.appendChild(empty)
        return
      }
      items.forEach(i => {
        const row = document.createElement('div')
        row.className = 'menu-item'
        const left = document.createElement('div')
        left.innerHTML = `<strong>${i.nome}</strong><div class="meta">${(i.ingredientes||[]).slice(0,3).join(', ')}</div>`
        const right = document.createElement('div')
        right.innerHTML = `<div>R$ ${Number(i.preco||0).toFixed(2)}</div>`
        row.appendChild(left)
        row.appendChild(right)
        list.appendChild(row)
      })
    }

    // Inicializa com a primeira categoria (Todos)
    renderItems.call(this, categories[0])

    // Conecta eventos das abas
    tabs.querySelectorAll('.tab-btn').forEach(b => {
      b.addEventListener('click', (ev) => {
        tabs.querySelectorAll('.tab-btn').forEach(x => x.classList.remove('active'))
        b.classList.add('active')
        const cat = b.dataset.category
        renderItems.call(this, cat)
      })
    })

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
const addSection = document.getElementById('add-section')
const addDishForm = document.getElementById('add-dish-form')
const dishRestaurant = document.getElementById('dish-restaurant')
const dishName = document.getElementById('dish-name')
const dishPrice = document.getElementById('dish-price')
const dishCategory = document.getElementById('dish-category')
const dishIngredients = document.getElementById('dish-ingredients')

const linkLogin = document.getElementById('link-login')
const linkRegister = document.getElementById('link-register')
const linkLogout = document.getElementById('link-logout')
const userBadge = document.getElementById('user-badge')

const authModal = document.getElementById('auth-modal')
const authTitle = document.getElementById('auth-title')
const authForm = document.getElementById('auth-form')
const authUser = document.getElementById('auth-user')
const authPass = document.getElementById('auth-pass')
const authSubmit = document.getElementById('auth-submit')
const authCancel = document.getElementById('auth-cancel')

let restaurantesAtuais = []
let authMode = 'login'
let currentUser = localStorage.getItem('boamesa-current-user') || ''

const USERS_KEY = 'boamesa-users'

function getUsers(){
  try{
    const raw = localStorage.getItem(USERS_KEY)
    return raw ? JSON.parse(raw) : []
  }catch(_err){
    return []
  }
}

function saveUsers(users){
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function openAuthModal(mode){
  authMode = mode
  const isRegister = mode === 'register'
  authTitle.textContent = isRegister ? 'Registrar' : 'Login'
  authSubmit.textContent = isRegister ? 'Registrar' : 'Entrar'
  authUser.value = ''
  authPass.value = ''
  authModal.style.display = 'flex'
  authUser.focus()
}

function closeAuthModal(){
  authModal.style.display = 'none'
}

function updateAuthUi(){
  const isLogged = Boolean(currentUser)
  linkLogin.style.display = isLogged ? 'none' : 'inline'
  linkRegister.style.display = isLogged ? 'none' : 'inline'
  linkLogout.style.display = isLogged ? 'inline' : 'none'
  userBadge.style.display = isLogged ? 'inline' : 'none'
  userBadge.textContent = isLogged ? `Olá, ${currentUser}` : ''
  addSection.style.display = isLogged ? 'block' : 'none'
}

function refreshRestaurantOptions(){
  dishRestaurant.innerHTML = ''
  restaurantesAtuais.forEach((rest, index) => {
    const option = document.createElement('option')
    option.value = String(index)
    option.textContent = rest.nome
    dishRestaurant.appendChild(option)
  })
}

function setStatus(text){
  statusEl.textContent = text
}

function clearContainer(){
  container.innerHTML = ''
}

function renderRestaurantes(list){
  restaurantesAtuais = list || []
  clearContainer()
  if(!list || list.length === 0){
    empty.style.display = 'block'
    refreshRestaurantOptions()
    return
  }
  empty.style.display = 'none'
  list.forEach(r => container.appendChild(r.render()))
  refreshRestaurantOptions()
}

// Função que retorna dados falsos (para desenvolvimento offline)
function loadFakeData(){
  setStatus('Usando dados locais')
  const r1 = new Restaurante('Cantina do Bairro', 'Rua A, 123')
  // adiciona categoria aos pratos para as abas: Pratos, Bebidas, Sobremesas, Especiais
  const p1 = new Prato('Lasanha', 35.5, ['massa', 'queijo', 'molho'])
  p1.categoria = 'Pratos'
  const p2 = new Prato('Salada', 18.0, ['alface', 'tomate', 'azeite'])
  p2.categoria = 'Pratos'
  const p3 = new Prato('Suco de Laranja', 8.5, ['laranja'])
  p3.categoria = 'Bebidas'
  const p4 = new Prato('Pudim', 12.0, ['leite', 'ovos', 'açúcar'])
  p4.categoria = 'Sobremesas'
  r1.adicionarPrato(p1)
  r1.adicionarPrato(p2)
  r1.adicionarPrato(p3)
  r1.adicionarPrato(p4)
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
      const itens = r.cardapio || r.menu || []
      itens.forEach(it => {
        const prato = new Prato(it.nome || it.name || 'Sem título', Number(it.preco || it.price || 0), it.ingredientes || it.ingredients || [])
        // Mapeia possíveis campos de categoria do backend
        prato.categoria = it.categoria || it.category || it.tipo || 'Pratos'
        rest.adicionarPrato(prato)
      })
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

// Hooks de autenticação
linkLogin.addEventListener('click', (ev) => {
  ev.preventDefault()
  openAuthModal('login')
})

linkRegister.addEventListener('click', (ev) => {
  ev.preventDefault()
  openAuthModal('register')
})

linkLogout.addEventListener('click', (ev) => {
  ev.preventDefault()
  currentUser = ''
  localStorage.removeItem('boamesa-current-user')
  updateAuthUi()
  setStatus('Logout realizado')
})

authCancel.addEventListener('click', () => {
  closeAuthModal()
})

authForm.addEventListener('submit', (ev) => {
  ev.preventDefault()
  const username = authUser.value.trim()
  const password = authPass.value

  if(!username || !password){
    setStatus('Preencha usuário e senha')
    return
  }

  const users = getUsers()

  if(authMode === 'register'){
    const exists = users.find(u => u.username === username)
    if(exists){
      setStatus('Usuário já existe')
      return
    }
    users.push({ username, password })
    saveUsers(users)
    currentUser = username
    localStorage.setItem('boamesa-current-user', username)
    updateAuthUi()
    closeAuthModal()
    setStatus('Registro realizado com sucesso')
    return
  }

  const valid = users.find(u => u.username === username && u.password === password)
  if(!valid){
    setStatus('Login inválido')
    return
  }

  currentUser = username
  localStorage.setItem('boamesa-current-user', username)
  updateAuthUi()
  closeAuthModal()
  setStatus('Login realizado com sucesso')
})

// Hook de adicionar prato
addDishForm.addEventListener('submit', (ev) => {
  ev.preventDefault()

  if(!currentUser){
    setStatus('Faça login para adicionar itens')
    return
  }

  const index = Number(dishRestaurant.value)
  const rest = restaurantesAtuais[index]
  if(!rest){
    setStatus('Selecione um restaurante válido')
    return
  }

  const nome = dishName.value.trim()
  const preco = Number(dishPrice.value)
  const categoria = dishCategory.value
  const ingredientes = dishIngredients.value
    .split(',')
    .map(i => i.trim())
    .filter(Boolean)

  if(!nome || Number.isNaN(preco)){
    setStatus('Preencha nome e preço válidos')
    return
  }

  const prato = new Prato(nome, preco, ingredientes)
  prato.categoria = categoria
  rest.adicionarPrato(prato)

  renderRestaurantes(restaurantesAtuais)
  addDishForm.reset()
  setStatus('Item adicionado com sucesso')
})

// Inicialização mínima
empty.style.display = 'block'
updateAuthUi()
setStatus('Pronto')

// Observação: cole aqui os comentários/respostas do Copilot para cada classe/método conforme exigido pela atividade.
