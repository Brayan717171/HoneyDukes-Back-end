const express = require('express')
const router = express.Router()
const produtoController = require('../controller/produtos/produtos_controler.js')
const bodyParser = require('body-parser')
const bodyParserJSON = bodyParser.json()

// ---------- [End Points] ------------------------

// GET - Lista todos os produtos
router.get('/', async function (request, response) {
    let result = await produtoController.listarProdutos()
    response.status(result.status_code).json(result)
})

// GET - Busca produto por ID completo
router.get('/:id', async function (request, response) {
    let id = request.params.id
    let result = await produtoController.filtrarProdutoID(id)
    response.status(result.status_code).json(result)
})

// GET - Filtra por ID de categoria
router.get('/categoria/id/:id', async function (request, response) {
    let id = request.params.id
    let result = await produtoController.filtrarProdutoCategoriaID(id)
    response.status(result.status_code).json(result)
})

// GET - Filtra por nome de categoria
router.get('/categoria/nome/:nome', async function (request, response) {
    let nome = request.params.nome
    let result = await produtoController.filtrarProdutoNomeCategoria(nome)
    response.status(result.status_code).json(result)
})

// GET - Filtra por ID de sabor
router.get('/sabor/id/:id', async function (request, response) {
    let id = request.params.id
    let result = await produtoController.filtrarProdutoSaborID(id)
    response.status(result.status_code).json(result)
})

// GET - Filtra por nome de sabor
router.get('/sabor/nome/:nome', async function (request, response) {
    let nome = request.params.nome
    let result = await produtoController.filtrarProdutoNomeSabor(nome)
    response.status(result.status_code).json(result)
})

// GET - Filtra por tipo
router.get('/tipo/:tipo', async function (request, response) {
    let tipo = request.params.tipo
    let result = await produtoController.filtrarProdutoTipo(tipo)
    response.status(result.status_code).json(result)
})

// GET - Filtra por tamanho
router.get('/tamanho/:tamanho', async function (request, response) {
    let tamanho = request.params.tamanho
    let result = await produtoController.filtrarProdutoTamanho(tamanho)
    response.status(result.status_code).json(result)
})

// GET - Filtra por faixa de preço  (?min=10&max=50)
router.get('/preco/faixa', async function (request, response) {
    let precoMin = request.query.min
    let precoMax = request.query.max
    let result = await produtoController.filtrarProdutosPreco(precoMin, precoMax)
    response.status(result.status_code).json(result)
})

// GET - Produtos em estoque
router.get('/estoque/disponivel', async function (request, response) {
    let result = await produtoController.filtrarProdutoEstoque()
    response.status(result.status_code).json(result)
})

// GET - Produtos com estoque baixo
router.get('/estoque/baixo', async function (request, response) {
    let result = await produtoController.filtrarEstoqueBaixo()
    response.status(result.status_code).json(result)
})

// GET - Produtos com mais de um sabor
router.get('/sabor/varios', async function (request, response) {
    let result = await produtoController.filtrarProdutosVariosSabores()
    response.status(result.status_code).json(result)
})

module.exports = router