const express = require('express')//Import do Express
const router = express.Router() // cria um objeto de rota para o arquivo
const produtoController = require('../../controller/produtos/produtos_controler.js') // ajuste o caminho se necessário
const bodyParser    = require('body-parser')
const bodyParserJSON = bodyParser.json()

//---------------- [END POINTS]-----------------------

router.post('/',bodyParserJSON,async function (request,response){
    let dados = request.body
    let contentType = request.headers['content-type']
    let result = await produtoController.inserirNovoProduto(dados,contentType)

    response.status(result.status_code)
    response.json(result)
})

router.get('/',async function(request,response) {
    let result = await produtoController.listarProdutos()
    response.status(result.status_code)
    response.json(result)
    
})

router.get('/:id',async function(request,response) {
    let id = request.params.id
    let result = await produtoController.buscarProduto(id)

    response.status(result.status_code)
    response.json(result)
})

router.put('/:id', bodyParserJSON, async function (request, response) {
    let contentType = request.headers['content-type']
    let id = request.params.id
    let produto = request.body

    let result = await produtoController.atualizarProduto(produto, id, contentType)

    response.status(result.status_code)
    response.json(result)
})

router.delete('/:id', async function (request, response) {
    let id = request.params.id
    let result = await produtoController.excluirProduto(id)

    response.status(result.status_code)
    response.json(result)
})

module.exports = router