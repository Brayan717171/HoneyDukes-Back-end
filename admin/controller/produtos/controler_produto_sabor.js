/***********************************************************************************************
 *  Objetivo: Arquivo responsavel pela validação,tratamento e manipulação de dados
 *            para o CRUD de Produto e Sabor
 *  Data 17/06/2026
 *  Autor: Thiago 
 *  Versão: 1.0
 **********************************************************************************************/

const configMessages = require('../modulo/configMessages.js')
const ProdutoSaborDAO = require('../../model/DAO/produto_sabor/produto_sabor.js')

const inserirNovoProdutoSabor = async function (produtoSabor) {
    let message = JSON.parse(JSON.stringify(configMessages))
    try {
        let validar = await validarDados(produtoSabor)

        if (validar) {
            return validar // 400
        } else {
            let result = await ProdutoSaborDAO.insertProdutoSabor(produtoSabor)

            if (result) {
                message.DEFAULT_MESSAGE.status = message.SUCCESS_CREATED_ITEM.status
                message.DEFAULT_MESSAGE.status_code = message.SUCCESS_CREATED_ITEM.status_code
                message.DEFAULT_MESSAGE.message = message.SUCCESS_CREATED_ITEM.message
                message.DEFAULT_MESSAGE.response = produtoSabor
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

const buscarProdutoSabor = async function (id) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        if (id == undefined || id == '' || id == null || isNaN(id)) {
            message.ERROR_BAD_REQUEST.field = '[ID] Inválido'
            return message.ERROR_BAD_REQUEST
        } else {
            let result = await ProdutoSaborDAO.selectByIdProdutoSabor(id)

            if (result) {
                message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                message.DEFAULT_MESSAGE.response.produto_sabor = result

                return message.DEFAULT_MESSAGE // 200
            } else {
                return message.ERROR_NOT_FOUND // 404
            }
        }
    } catch (error) {
        return message.ERROR_INTERNAL_CONTROLER // 500 (Controller)
    }
}

const buscarSaboresByIdProduto = async function (idProduto) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        if (idProduto == undefined || idProduto == '' || idProduto == null || isNaN(idProduto)) {
            message.ERROR_BAD_REQUEST.field = '[ID_PRODUTO] Inválido'
            return message.ERROR_BAD_REQUEST
        } else {
            let result = await ProdutoSaborDAO.selectSaboresByIdProduto(idProduto)

            if (result) {
                message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                message.DEFAULT_MESSAGE.response.produto_sabor = result

                return message.DEFAULT_MESSAGE // 200
            } else {
                return message.ERROR_NOT_FOUND // 404
            }
        }
    } catch (error) {
        return message.ERROR_INTERNAL_CONTROLER // 500 (Controller)
    }
}

const buscarProdutosByIdSabor = async function (idSabor) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        if (idSabor == undefined || idSabor == '' || idSabor == null || isNaN(idSabor)) {
            message.ERROR_BAD_REQUEST.field = '[ID_SABOR] Inválido'
            return message.ERROR_BAD_REQUEST
        } else {
            let result = await ProdutoSaborDAO.selectProdutosByIdSabor(idSabor)

            if (result) {
                message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                message.DEFAULT_MESSAGE.response.produto_sabor = result

                return message.DEFAULT_MESSAGE // 200
            } else {
                return message.ERROR_NOT_FOUND // 404
            }
        }
    } catch (error) {
        return message.ERROR_INTERNAL_CONTROLER // 500 (Controller)
    }
}

const listarProdutoSabor = async function () {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        let result = await ProdutoSaborDAO.selectAllProdutoSabor()

        if (result) {
            if (result.length > 0) {
                message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                message.DEFAULT_MESSAGE.response.count = result.length
                message.DEFAULT_MESSAGE.response.produtoSabor = result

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

const excluirProdutoSabor = async function (id) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        let resultBuscarID = await buscarProdutoSabor(id)

        if (resultBuscarID.status) {
            let result = await ProdutoSaborDAO.deleteProdutoSabor(id)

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

const excluirSaboresIdProduto = async function (idProduto) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        let result = await ProdutoSaborDAO.deleteSaboresByIDProduto(idProduto)

        if (result) {
            return message.SUCCESS_DELETED_ITEM // 200
        } else {
            return message.ERROR_INTERNAL_SEVER_MODEL // 500 (Model)
        }
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_CONTROLER // 500 (Controller)
    }
}

const validarDados = async function (produtoSabor) {
    let message = JSON.parse(JSON.stringify(configMessages))

    if (produtoSabor.id_produto == undefined || produtoSabor.id_produto == null || produtoSabor.id_produto == '' || isNaN(produtoSabor.id_produto)) {
        message.ERROR_BAD_REQUEST.field = '[ID_PRODUTO] INVÁLIDO'
        return message.ERROR_BAD_REQUEST
    } else if (produtoSabor.id_sabor == undefined || produtoSabor.id_sabor == null || produtoSabor.id_sabor == '' || isNaN(produtoSabor.id_sabor)) {
        message.ERROR_BAD_REQUEST.field = '[ID_SABOR] INVÁLIDO'
        return message.ERROR_BAD_REQUEST
    } else {
        return false
    }
}

module.exports = {
    inserirNovoProdutoSabor,
    buscarProdutoSabor,
    listarProdutoSabor,
    excluirProdutoSabor,

    buscarSaboresByIdProduto,
    buscarProdutosByIdSabor,
    excluirSaboresIdProduto
}
