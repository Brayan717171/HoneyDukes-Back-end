/***********************************************************************************************
 *  Objetivo: Arquivo responsavel pela validação,tratamento e manipulação de dados
 *            para o CRUD de plataforma
 *  Data 10/06/2026
 *  Autor: Maxwillian Santana
 *  Versão: 1.0
 **********************************************************************************************/

const configMessages = require('../modulo/configMessages.js')
const produtoDAO = require('../../model/DAO/produtos/produtos.js')
const { default: knex } = require('knex')

const controller_tamanho = require('../tamanho/controller_tamanho.js')
const controler_tipoProduto = require('../tipo_produto/tipo_produto.js')
const controller_produtoCategoria = require('./controler_produto_categoria.js')

const inserirNovoProduto = async function (produto, contentType) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        if (String(contentType).toUpperCase() == 'APPLICATION/JSON'.toUpperCase()) {
            let validar = await validarProduto(produto)

            if (validar) {
                return validar // 400
            } else {
                let result = await produtoDAO.insertProduto(produto)
                if (result) { //201

                    produto.id = result
                    console.log(result)
                    //Manipulação de dados para inserir as categorias do filme 
                    for(categoria of produto.categoria){
                        let produtoCategoria = {"id_produto":produto.id,
                                                "id_categoria":categoria.id
                        }
                        let resultInsertCategoria = await controller_produtoCategoria.inserirNovoProdutoCategoria(produtoCategoria)
                        console.log(resultInsertCategoria)
                        if(resultInsertCategoria.status){
                            return message.SUCCESS_CREATED_WARNING // 201 com alerta de dados não inseridos 
                        }
                    }

                    message.DEFAULT_MESSAGE.status = message.SUCCESS_CREATED_ITEM.status;
                    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_CREATED_ITEM.status_code;
                    message.DEFAULT_MESSAGE.message = message.SUCCESS_CREATED_ITEM.message;
                    message.DEFAULT_MESSAGE.response = produto
                } else {
                    return message.ERROR_INTERNAL_SEVER_MODEL //500
                }
                return message.DEFAULT_MESSAGE //200
            }
        } else {
            return message.ERROR_CONTENT_TYPE; //415
        }
    } catch (error) {
        return message.ERROR_INTERNAL_CONTROLER // 500 (Controller)
    }

}

const listarProdutos = async function () {
    let message = JSON.parse(JSON.stringify(configMessages))
    try {
        let result = await produtoDAO.selectAllProduto()
        if (result) {
            if (result.length > 0) {

                for (let produto of result) {

                    let resultTamanho = await controller_tamanho.buscarTamanho(produto.id_tamanho)
                    if (resultTamanho.status) {
                        produto.tamanho = resultTamanho.response.tamanho[0]
                        delete produto.id_tamanho
                    }
                
                    let resultTipo = await controler_tipoProduto.buscarTipoProduto(produto.id_tipo_produto)
                    if (resultTipo.status) {
                        produto.tipo_produto = resultTipo.response.tipoProduto[0] 
                        delete produto.id_tipo_produto
                    }
                
                    let resultCategoria = await controller_produtoCategoria.buscarCategoriasByIdProduto(produto.id)
                    if (resultCategoria.status) {
                        produto.categoria = resultCategoria.response.produto_categoria
                    }
                }

                message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                message.DEFAULT_MESSAGE.response.count = result.length
                message.DEFAULT_MESSAGE.response.produto = result

                return message.DEFAULT_MESSAGE // 200
            } else {
                return message.ERROR_NOT_FOUND // 404
            }
        } else {
            return message.ERROR_INTERNAL_SEVER_MODEL // 500 (Model)
        }
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_CONTROLER // 500 (Controller)
    }
}

const buscarProduto = async function (id) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        if (id == undefined || id == '' || id == null || isNaN(id)) {
            message.ERROR_BAD_REQUEST.field = '[ID] Inválido'
            return message.ERROR_BAD_REQUEST
        } else {
            let result = await produtoDAO.selectByIdProduto(id)

            if (result && result.length > 0) {

                for (produto of result) {
                    // Busca tamanho
                    let resultTamanho = await controller_tamanho.buscarTamanho(produto.id_tamanho)
                    if (resultTamanho.status) {
                        produto.tamanho = resultTamanho.response.tamanho
                        delete produto.id_tamanho
                    }

                    let resultTipo = await controler_tipoProduto.buscarTipoProduto(produto.id_tipo_produto)
                    if (resultTipo.status) {
                        produto.tipo_produto = resultTipo.response.tipoProduto
                        delete produto.id_tipo_produto
                    }
                }

                message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                message.DEFAULT_MESSAGE.response.produto = result

                return message.DEFAULT_MESSAGE // 200
            } else {
                return message.ERROR_NOT_FOUND // 404
            }
        }
    } catch (error) {
        return message.ERROR_INTERNAL_CONTROLER // 500 (Controller)
    }
}

const atualizarProduto = async function (produto, id, contentType) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        if (String(contentType).toLocaleUpperCase() == 'APPLICATION/JSON') {
            let resultID = await buscarProduto(id)

            if (resultID.status) {
                let validar = await validarProduto(produto)

                if (!validar) {
                    produto.id = id

                    let result = await produtoDAO.updateProduto(produto)

                    if (result) {
                        message.DEFAULT_MESSAGE.status = message.SUCCESS_UPDETED_ITEM.status
                        message.DEFAULT_MESSAGE.status_code = message.SUCCESS_UPDETED_ITEM.status_code
                        message.DEFAULT_MESSAGE.message = message.SUCCESS_UPDETED_ITEM.message
                        message.DEFAULT_MESSAGE.response = produto

                        return message.DEFAULT_MESSAGE // 200
                    } else {
                        return message.ERROR_INTERNAL_SEVER_MODEL // 500 (Model)
                    }
                } else {
                    return validar // 400
                }
            } else {
                return resultID // 400 ou 404 ou 500
            }
        } else {
            return message.ERROR_CONTENT_TYPE // 415
        }
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_CONTROLER // 500 (Controller)
    }
}

const validarProduto = async function (produto) {
    let message = JSON.parse(JSON.stringify(configMessages))

    // nome - varchar(150) NOT NULL
    if (produto.nome == undefined || produto.nome == null || produto.nome == '' || produto.nome.length > 150) {
        message.ERROR_BAD_REQUEST.field = "[NOME] INVÁLIDO"
        return message.ERROR_BAD_REQUEST // 400

        // descricao - text (NULL permitido)
    } else if (produto.descricao != undefined && produto.descricao != null && typeof produto.descricao !== 'string') {
        message.ERROR_BAD_REQUEST.field = "[DESCRICAO] INVÁLIDA"
        return message.ERROR_BAD_REQUEST // 400

        // quantidade_estoque - int (NULL permitido)
    } else if (produto.quantidade_estoque != undefined && produto.quantidade_estoque != null && (isNaN(produto.quantidade_estoque) || produto.quantidade_estoque < 0)) {
        message.ERROR_BAD_REQUEST.field = "[QUANTIDADE_ESTOQUE] INVÁLIDA"
        return message.ERROR_BAD_REQUEST // 400

        // imagem_url - varchar(255) (NULL permitido)
    } else if (produto.imagem_url != undefined && produto.imagem_url != null && produto.imagem_url.length > 255) {
        message.ERROR_BAD_REQUEST.field = "[IMAGEM_URL] INVÁLIDA"
        return message.ERROR_BAD_REQUEST // 400

        // unidade_produto - int (NULL permitido)
    } else if (produto.unidade_produto != undefined && produto.unidade_produto != null && (isNaN(produto.unidade_produto) || produto.unidade_produto < 0)) {
        message.ERROR_BAD_REQUEST.field = "[UNIDADE_PRODUTO] INVÁLIDA"
        return message.ERROR_BAD_REQUEST // 400

        // quantidade_sabores - int (NULL permitido)
    } else if (produto.quantidade_sabores != undefined && produto.quantidade_sabores != null && (isNaN(produto.quantidade_sabores) || produto.quantidade_sabores < 0)) {
        message.ERROR_BAD_REQUEST.field = "[QUANTIDADE_SABORES] INVÁLIDA"
        return message.ERROR_BAD_REQUEST // 400

        // id_tamanho - int NOT NULL (FK)
    } else if (produto.id_tamanho == undefined || produto.id_tamanho == null || produto.id_tamanho == '' || isNaN(produto.id_tamanho) || produto.id_tamanho <= 0) {
        message.ERROR_BAD_REQUEST.field = "[ID_TAMANHO] INVÁLIDO"
        return message.ERROR_BAD_REQUEST // 400

        // id_tipo_produto - int NOT NULL (FK)
    } else if (produto.id_tipo_produto == undefined || produto.id_tipo_produto == null || produto.id_tipo_produto == '' || isNaN(produto.id_tipo_produto) || produto.id_tipo_produto <= 0) {
        message.ERROR_BAD_REQUEST.field = "[ID_TIPO_PRODUTO] INVÁLIDO"
        return message.ERROR_BAD_REQUEST // 400

    } else {
        return false
    }
}

const excluirProduto = async function (id) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        let resultBuscarID = await buscarProduto(id)

        if (resultBuscarID.status) {
            let result = await produtoDAO.deleteProduto(id)

            if (result) {
                return message.SUCCESS_DELETED_ITEM // 200
            } else {
                return message.ERROR_INTERNAL_SEVER_MODEL // 500 (Model)
            }
        } else {
            return resultBuscarID // 400 ou 404
        }
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_CONTROLER // 500 (Controller)
    }
}

module.exports = {
    inserirNovoProduto,
    listarProdutos,
    buscarProduto,
    atualizarProduto,
    excluirProduto
}

