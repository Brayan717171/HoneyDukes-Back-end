/****************************************************************************************************
 *  Objetivo: Arquivo responsavel pelos End Points do Usuario
 *  Data 09/06/2026
 *  Autor: Maxwillian Santana
 *  Versão: 1.0
 *****************************************************************************************************/

const express = require('express')
const cors = require('cors')        // ← faltava importar cors
const bodyParser = require('body-parser')
const app = express()               // ← faltava declarar app
const bodyParserJSON = bodyParser.json()

const corsOptions = {
    origin: ["*"],
    methods: "GET, POST, PUT, DELETE, OPTIONS",
    allowedHeaders: ["Content-type", "Authorization"], // ← "Authorization" estava errado
}

app.use(cors(corsOptions))
app.use(bodyParserJSON)

// END POINTS--------------------------------------------

const produtoRouter = require('./routes/produto.routes.js')
app.use('/v1/senai/produtos', cors(), produtoRouter)

//-----------------------------------------------------------
const PORT = process.env.PORT || 8080;
app.listen(PORT, function(){
    console.log("API FUNCIONANDO E AGUARDANDO NOVAS REQUISIÇÕES ...");
});