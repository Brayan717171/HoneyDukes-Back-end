const express = require('express')
const router = express.Router()
const bodyParser = require('body-parser')
const bodyParserJSON = bodyParser.json()
const tipoProdutoController = require('../controller/tipo_produto/tipo_produto.js')

router.post('/', bodyParserJSON, async function (request, response) {
    let dados = request.body
    let contentType = request.headers['content-type']
    let result = await tipoProdutoController.inserirNovoTipoProduto(dados, contentType)

    response.status(result.status_code)
    response.json(result)
})

router.get('/:id', async function (request, response) {
    let id = request.params.id
    let result = await tipoProdutoController.buscarTipoProduto(id)

    response.status(result.status_code)
    response.json(result)
})

router.put('/:id', bodyParserJSON, async function (request, response) {
    let contentType = request.headers['content-type']
    let id = request.params.id
    let tipoProduto = request.body

    let result = await tipoProdutoController.atualizarTipoProduto(tipoProduto, id, contentType)

    response.status(result.status_code)
    response.json(result)
})

router.get('/', async function (request, response) {
    let result = await tipoProdutoController.listarTiposProduto()

    response.status(result.status_code)
    response.json(result)
})

router.delete('/:id', async function (request, response) {
    let id = request.params.id
    let result = await tipoProdutoController.excluirTipoProduto(id)

    response.status(result.status_code)
    response.json(result)
})

module.exports = router