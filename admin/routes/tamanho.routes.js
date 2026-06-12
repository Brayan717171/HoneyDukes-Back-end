const express = require('express')
const router = express.Router()
const bodyParser = require('body-parser')
const bodyParserJSON = bodyParser.json()
const tamanhoController = require('../controller/tamanho/controller_tamanho.js')

router.post('/', bodyParserJSON, async function (request, response) {
    let dados = request.body
    let contentType = request.headers['content-type']
    let result = await tamanhoController.inserirNovoTamanho(dados, contentType)

    response.status(result.status_code)
    response.json(result)
})

router.get('/:id', async function (request, response) {
    let id = request.params.id
    let result = await tamanhoController.buscarTamanho(id)

    response.status(result.status_code)
    response.json(result)
})

router.put('/:id', bodyParserJSON, async function (request, response) {
    let contentType = request.headers['content-type']
    let id = request.params.id
    let tamanho = request.body

    let result = await tamanhoController.atualizarTamanho(tamanho, id, contentType)

    response.status(result.status_code)
    response.json(result)
})

router.get('/', async function (request, response) {
    let result = await tamanhoController.listarTamanhos()

    response.status(result.status_code)
    response.json(result)
})

router.delete('/:id', async function (request, response) {
    let id = request.params.id
    let result = await tamanhoController.excluirTamanho(id)

    response.status(result.status_code)
    response.json(result)
})

module.exports = router