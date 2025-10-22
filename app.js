// app.js - Estruturas POO geradas com Copilot (cole aqui as explicações do Copilot como comentários)

// Copilot, me explique esta classe. O que é um 'constructor'?
// (Cole a resposta que o Copilot fornecer como comentário aqui, por exemplo: "O constructor é um método especial..." )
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

// Copilot, explique por que usamos 'this' nos métodos acima.
// (Cole a resposta do Copilot como comentário aqui.)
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

// Dados falsos para teste (o objetivo é depois substituir por fetch para o MongoDB Data API usando variáveis de ambiente)
const r1 = new Restaurante('Cantina do Bairro', 'Rua A, 123')
const p1 = new Prato('Lasanha', 35.5, ['massa', 'queijo', 'molho'])
const p2 = new Prato('Salada', 18.0, ['alface', 'tomate', 'azeite'])

r1.adicionarPrato(p1)
r1.adicionarPrato(p2)

const container = document.getElementById('restaurantes')
container.appendChild(r1.render())

// TODO: Substituir os dados falsos pela chamada fetch para MongoDB Data API:
// fetch(process.env.API_URL, { headers: { 'x-api-key': process.env.API_KEY }}) ...
