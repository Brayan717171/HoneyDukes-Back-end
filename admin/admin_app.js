/****************************************************************************************************
 *  Objetivo: Arquivo responsavel pelos End Points do Usuario
 *  Data 09/06/2026
 *  Autor: Maxwillian Santana
 *  Versão: 1.0
 *****************************************************************************************************/

const express = require("express");
const cors = require("cors");
const app = express();
const bodyParser = require('body-parser')

const bodyParserJSON =bodyParser.json()

const corsOptions ={
    origin:["*"],
    methods:"GET, POST, PUT, DELETE, OPTIONS",
    allowedHeaders: ["Content-type", "Autorization"],
}
app.use(cors(corsOptions))

//----------------------------[END POINTS]-----------------------------
const produtoRouter = require('./routes/produto/produto.routes.js') // ajuste o caminho
app.use('/v1/senai/admin/produtos', cors(), produtoRouter)

const saborRouter = require('./routes/sabor/sabor_routes.js') // ajuste o caminho
app.use('/v1/senai/admin/sabor', cors(), saborRouter)
app.use('/v1/senai/admin/sabores', cors(), saborRouter)
//---------------------------------------------------------------------

const PORT = process.env.PORT || 8080;
app.listen(PORT,function(){
  console.log("API FUNCIONANDO E AGUARDANDO NOVAS REQUISIÇÕES ...");
});
