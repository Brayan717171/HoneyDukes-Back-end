/****************************************************************************************************
 *  Objetivo: Arquivo responsavel pelos End Points do Usuario
 *  Data 09/06/2026
 *  Autor: Maxwillian Santana
 *  Versão: 1.0
 *****************************************************************************************************/

const express = require('express')
const cors = require('cors')      
const bodyParser = require('body-parser')
const app = express()            
const bodyParserJSON = bodyParser.json()

const corsOptions = {
    origin: ["*"],
    methods: "GET, POST, PUT, DELETE, OPTIONS",
    allowedHeaders: ["Content-type", "Authorization"], 
}

app.use(cors(corsOptions))
app.use(bodyParserJSON)

// END POINTS--------------------------------------------

const produtoRouter = require('./routes/produto.routes.js')
app.use('/v1/senai/produtos', cors(), produtoRouter)

//-----------------------------------------------------------
const PORT = process.env.USER_API_PORT;
app.listen(PORT, function(){
    console.log(`API DE USER FUNCIONANDO EM http://localhost:${PORT} E AGUARDANDO NOVAS REQUISIÇÕES...`);
});