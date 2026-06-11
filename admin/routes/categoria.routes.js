const express = require('express')
const router = express.Router()                                       
const bodyParser = require('body-parser')
const bodyParserJSON = bodyParser.json()
const categoriaController = require('../controller/categorias/categoria_controller.js')

router.post('/', bodyParserJSON, async function (request, response) {
    let dados = request.body
    let contentType = request.headers['content-type']
    let result = await categoriaController.inserirNovaCategoria(dados, contentType)

    response.status(result.status_code)
    response.json(result)
})

router.get('/:id', async function (request, response) {
    let id = request.params.id
    let result = await categoriaController.buscarCategoria(id)

    response.status(result.status_code)
    response.json(result)
})

router.put('/:id', bodyParserJSON, async function (request, response) {
    let contentType = request.headers['content-type']
    let id = request.params.id
    let categoria = request.body

    let result = await categoriaController.atualizarCategoria(categoria, id, contentType)

    response.status(result.status_code)
    response.json(result)
})

router.get('/', async function (request, response) {
    let result = await categoriaController.listarCategorias()

    response.status(result.status_code)
    response.json(result)
})

router.delete('/:id', async function (request, response) {
    let id = request.params.id
    let result = await categoriaController.excluirCategoria(id)

    response.status(result.status_code)
    response.json(result)
})

module.exports = router