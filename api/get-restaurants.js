// Endpoint serverless para Vercel — busca restaurantes da MongoDB Data API usando variáveis de ambiente

const DEFAULT_FAKE = [{
  nome: 'Cantina do Bairro',
  endereco: 'Rua A, 123',
  cardapio: [
    { nome: 'Lasanha', preco: 35.5, ingredientes: ['massa','queijo','molho'] },
    { nome: 'Salada', preco: 18.0, ingredientes: ['alface','tomate','azeite'] }
  ]
}]

module.exports = async (req, res) => {
  const API_URL = process.env.API_URL
  const API_KEY = process.env.API_KEY

  if(!API_URL || !API_KEY){
    return res.json({ ok: true, data: DEFAULT_FAKE, note: 'Sem variáveis de ambiente — retornando dados fake' })
  }

  try{
    const fetchRes = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'api-key': API_KEY
      },
      body: JSON.stringify({
        // Exemplo para a Data API 'find' — adapte conforme sua coleção/nome de DB
        dataSource: 'Cluster0',
        database: 'projeto',
        collection: 'restaurantes',
        filter: {}
      })
    })

    if(!fetchRes.ok){
      const text = await fetchRes.text()
      return res.status(502).json({ ok: false, error: 'Erro na Data API: ' + text })
    }

    const json = await fetchRes.json()
    // A resposta da MongoDB Data API geralmente contém um campo 'documents'
    const docs = json.documents || json || []

    return res.json({ ok: true, data: docs })
  }catch(err){
    console.error('Erro no serverless:', err)
    return res.status(500).json({ ok: false, error: err.message })
  }
}
