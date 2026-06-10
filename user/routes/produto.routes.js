const express = require('express')//Import do Express
const router = express.Router() // cria um objeto de rota para o arquivo
const produtoController = require('../controller/produtos/produtos_controler.js') // ajuste o caminho se necessário
const bodyParser    = require('body-parser')
const bodyParserJSON = bodyParser.json()

// ---------- [End Points] ------------------------
router.get('/',async function(request,response) {
    let result = await produtoController.listarProdutos()

    response.status(result.status_code)
    response.json(result)
})

module.exports = router