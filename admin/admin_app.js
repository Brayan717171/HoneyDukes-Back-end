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
const { verifyJWT } = require('./middleware/middlewareJWT.js')

const bodyParserJSON = bodyParser.json()

const corsOptions = {
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "x-access-token"],
}
app.use(cors(corsOptions))

//----------------------------[END POINTS]-----------------------------
const produtoRouter = require('./routes/produto.routes.js')
app.use('/v1/senai/admin/produtos', verifyJWT ,cors(), produtoRouter)

const categoriaRouter = require('./routes/categoria.routes.js')
app.use('/v1/senai/admin/categoria',verifyJWT , cors(), categoriaRouter)

const saborRouter = require('./routes/sabor.routes.js')
app.use('/v1/senai/admin/sabor',verifyJWT , cors(), saborRouter)

const tamanhoRouter = require('./routes/tamanho.routes.js')
app.use('/v1/senai/admin/tamanho',verifyJWT , cors(), tamanhoRouter)

const tipoProdutoRouter = require('./routes/tipo_produto.js')
app.use('/v1/senai/admin/tipo-produto',verifyJWT , cors(), tipoProdutoRouter)

const adminRouter = require('./routes/admin.routes.js')
app.use('/v1/senai/admin/admin', cors(), adminRouter)

//---------------------------------------------------------------------

const PORT = process.env.PORT || 8080;
app.listen(PORT, function () {
    console.log("API FUNCIONANDO E AGUARDANDO NOVAS REQUISIÇÕES ...");
});