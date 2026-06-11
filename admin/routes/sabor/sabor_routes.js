const express = require('express')//Import do Express
const router = express.Router() // cria um objeto de rota para o arquivo
const saborController = require('../../controller/sabor/sabor_controller') // ajuste o caminho se necessário
const bodyParser    = require('body-parser')
const bodyParserJSON = bodyParser.json()

//---------------- [END POINTS]-----------------------

router.post('/',bodyParserJSON,async function (request,response){
    let dados = request.body
    let contentType = request.headers['content-type']
    let result = await saborController.inserirNovoSabor(dados,contentType)

    response.status(result.status_code)
    response.json(result)
})

module.exports = router
