/***********************************************************************************************
 *  Objetivo: Arquivo responsavel pela validação,tratamento e manipulação de dados
 *            para o CRUD de Produto e Categoria
 *  Data 22/05/2026
 *  Autor: Maxwillian Santana
 *  Versão: 1.0
 **********************************************************************************************/

const configMessages = require('../modulo/configMessages.js')
const ProdutoCategoriaDAO = require('../../model/DAO/produto_categoria/produto_categoria.js') 

const inserirNovoProdutoCategoria = async function (produtoCategoria) {
    let message = JSON.parse(JSON.stringify(configMessages))
    try {
            let validar = await validarDados(produtoCategoria)

            if (validar) {
                return validar // 400
            } else {
                let result = await ProdutoCategoriaDAO.insertProdutoCategoria(produtoCategoria)

                if (result) {
                    message.DEFAULT_MESSAGE.status = message.SUCCESS_CREATED_ITEM.status
                    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_CREATED_ITEM.status_code
                    message.DEFAULT_MESSAGE.message = message.SUCCESS_CREATED_ITEM.message
                    message.DEFAULT_MESSAGE.response = produtoCategoria

                } else {
                    return message.ERROR_INTERNAL_SEVER_MODEL // 500
                }
                return message.DEFAULT_MESSAGE
            }
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_CONTROLER // 500 (controller)
    }
}

const buscarProdutoCategoria = async function (id) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        if (id == undefined || id == '' || id == null || isNaN(id)) {
            message.ERROR_BAD_REQUEST.field = '[ID] Inválido'
            return message.ERROR_BAD_REQUEST
        } else {
            let result = await ProdutoCategoriaDAO.selectByIdProdutoCategoria(id)

            if (result) {
                message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                message.DEFAULT_MESSAGE.response.produto_categoria = result

                return message.DEFAULT_MESSAGE // 200
            } else {
                return message.ERROR_NOT_FOUND // 404
            }
        }
    } catch (error) {
        return message.ERROR_INTERNAL_CONTROLER // 500 (Controller)
    }
}

const buscarProdutosByIdCategoria = async function (idCategoria) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        if (idCategoria == undefined || idCategoria == '' || idCategoria == null || isNaN(idCategoria)) {
            message.ERROR_BAD_REQUEST.field = '[ID_CATEGORIA] Inválido'
            return message.ERROR_BAD_REQUEST
        } else {
            let result = await ProdutoCategoriaDAO.selectProdutosByIdCategoria(idCategoria)

            if (result) {
                message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                message.DEFAULT_MESSAGE.response.produto_categoria = result

                return message.DEFAULT_MESSAGE // 200
            } else {
                return message.ERROR_NOT_FOUND // 404
            }
        }
    } catch (error) {
        return message.ERROR_INTERNAL_CONTROLER // 500 (Controller)
    }
}

const buscarCategoriasByIdProduto = async function (idProduto) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        if (idProduto == undefined || idProduto == '' || idProduto == null || isNaN(idProduto)) {
            message.ERROR_BAD_REQUEST.field = '[ID_PRODUTO] Inválido'
            return message.ERROR_BAD_REQUEST
        } else {
            let result = await ProdutoCategoriaDAO.selectCategoriaByIdProduto(idProduto)

            if (result) {
                message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                message.DEFAULT_MESSAGE.response.produto_categoria = result

                return message.DEFAULT_MESSAGE // 200
            } else {
                return message.ERROR_NOT_FOUND // 404
            }
        }
    } catch (error) {
        return message.ERROR_INTERNAL_CONTROLER // 500 (Controller)
    }
}

const validarDados = async function (produtoCategoria) {
    let message = JSON.parse(JSON.stringify(configMessages))

    if (produtoCategoria.id_produto == undefined || produtoCategoria.id_produto == null || produtoCategoria.id_produto == '' || isNaN(produtoCategoria.id_produto)) {
        message.ERROR_BAD_REQUEST.field = '[ID_PRODUTO] INVÁLIDO'
        return message.ERROR_BAD_REQUEST
    } else if (produtoCategoria.id_categoria == undefined || produtoCategoria.id_categoria == null || produtoCategoria.id_categoria == '' || isNaN(produtoCategoria.id_categoria)) {
        message.ERROR_BAD_REQUEST.field = '[ID_CATEGORIA] INVÁLIDO'
        return message.ERROR_BAD_REQUEST
    } else {
        return false
    }
}

const listarProdutoCategoria = async function () {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        let result = await ProdutoCategoriaDAO.selectAllProdutoCategoria()

        if (result) {
            if (result.length > 0) {
                message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                message.DEFAULT_MESSAGE.response.count = result.length
                message.DEFAULT_MESSAGE.response.produtoCategoria = result

                return message.DEFAULT_MESSAGE // 200
            } else {
                return message.ERROR_NOT_FOUND // 404
            }
        } else {
            return message.ERROR_INTERNAL_SEVER_MODEL // 500 (Model)
        }
    } catch (error) {
        return message.ERROR_INTERNAL_CONTROLER // 500 (Controller)
    }
}

const excluirProdutoCategoria = async function (id) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        let resultBuscarID = await buscarProdutoCategoria(id)

        if (resultBuscarID.status) {
            let result = await ProdutoCategoriaDAO.deleteProdutoCategoria(id)

            if (result) {
                return message.SUCCESS_DELETED_ITEM // 200 (Registro excluído)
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

//Função para excluir as categorias relacionadas com o produto
const excluirCategoriasIdProduto = async function (idProduto) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
            let result = await ProdutoCategoriaDAO.deleteCategoriasByIDProduto(idProduto)

            if (result) {
                return message.SUCCESS_DELETED_ITEM // 200 (Registro excluído)
            } else {
                return message.ERROR_INTERNAL_SEVER_MODEL // 500 (Model)
            }
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_CONTROLER // 500 (Controller)
    }
}

module.exports = {
    inserirNovoProdutoCategoria,
    buscarProdutoCategoria,
    listarProdutoCategoria,
    excluirProdutoCategoria,

    buscarProdutosByIdCategoria,
    buscarCategoriasByIdProduto,
    excluirCategoriasIdProduto
}