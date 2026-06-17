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

const corsOptions = {
  origin: "*",   // string, não array
  methods: "GET, POST, PUT, DELETE, OPTIONS",
  allowedHeaders: ["Content-type", "Autorization"],
}
app.use(cors(corsOptions))

//----------------------------[END POINTS]-----------------------------
const produtoRouter = require('./routes/produto.routes.js') // ajuste o caminho - Produtos
app.use('/v1/senai/admin/produtos', cors(), produtoRouter)

const categoriaRouter = require('./routes/categoria.routes.js')
app.use('/v1/senai/admin/categoria',cors(),categoriaRouter) // ajuste do caminho - Categoria

const saborRouter = require('./routes/sabor.routes.js')
app.use('/v1/senai/admin/sabor', cors(), saborRouter)

const tamanhoRouter = require('./routes/tamanho.routes.js')
app.use('/v1/senai/admin/tamanho', cors(), tamanhoRouter)

const tipoProdutoRouter = require('./routes/tipo_produto.js')
app.use('/v1/senai/admin/tipo-produto', cors(), tipoProdutoRouter)

const adminRouter = require('./routes/admin.routes.js')
app.use('/v1/senai/admin/admin', cors(), adminRouter)

//---------------------------------------------------------------------

const PORT = process.env.PORT || 8080;
app.listen(PORT,function(){
  console.log("API FUNCIONANDO E AGUARDANDO NOVAS REQUISIÇÕES ...");
});