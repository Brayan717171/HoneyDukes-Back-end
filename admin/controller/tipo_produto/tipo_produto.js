const configMessages = require('../modulo/configMessages.js')
const tipoProdutoDAO = require('../../model/DAO/tipo_produto/tipo_produto.js')

const inserirNovoTipoProduto = async function (tipoProduto, contentType) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        if (String(contentType).toUpperCase() == 'APPLICATION/JSON'.toUpperCase()) {
            let validar = await validarTipoProduto(tipoProduto)

            if (validar) {
                return validar // 400
            } else {
                let result = await tipoProdutoDAO.insertTipoProduto(tipoProduto)

                if (result) {
                    tipoProduto.id = result
                    message.DEFAULT_MESSAGE.status = message.SUCCESS_CREATED_ITEM.status
                    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_CREATED_ITEM.status_code
                    message.DEFAULT_MESSAGE.message = message.SUCCESS_CREATED_ITEM.message
                    message.DEFAULT_MESSAGE.response = tipoProduto
                } else {
                    return message.ERROR_INTERNAL_SEVER_MODEL // 500
                }
                return message.DEFAULT_MESSAGE
            }
        } else {
            return message.ERROR_CONTENT_TYPE // 415
        }
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_CONTROLER // 500 (Controller)
    }
}

const buscarTipoProduto = async function (id) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        if (id == undefined || id == '' || id == null || isNaN(id)) {
            message.ERROR_BAD_REQUEST.field = '[ID] Inválido'
            return message.ERROR_BAD_REQUEST
        } else {
            let result = await tipoProdutoDAO.selectByIdTipoProduto(id)

            if (result && result.length > 0) {
                message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                message.DEFAULT_MESSAGE.response.tipoProduto = result

                return message.DEFAULT_MESSAGE // 200
            } else {
                return message.ERROR_NOT_FOUND // 404
            }
        }
    } catch (error) {
        return message.ERROR_INTERNAL_CONTROLER // 500 (Controller)
    }
}

const atualizarTipoProduto = async function (tipoProduto, id, contentType) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        if (String(contentType).toLocaleUpperCase() == 'APPLICATION/JSON') {
            let resultID = await buscarTipoProduto(id)

            if (resultID.status) {
                let validar = await validarTipoProduto(tipoProduto)

                if (!validar) {
                    tipoProduto.id = id

                    let result = await tipoProdutoDAO.updateTipoProduto(tipoProduto)

                    if (result) {
                        message.DEFAULT_MESSAGE.status = message.SUCCESS_UPDETED_ITEM.status
                        message.DEFAULT_MESSAGE.status_code = message.SUCCESS_UPDETED_ITEM.status_code
                        message.DEFAULT_MESSAGE.message = message.SUCCESS_UPDETED_ITEM.message
                        message.DEFAULT_MESSAGE.response = tipoProduto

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

const validarTipoProduto = async function (tipoProduto) {
    let message = JSON.parse(JSON.stringify(configMessages))

    if (tipoProduto.tipo == undefined || tipoProduto.tipo == null || tipoProduto.tipo == '' || tipoProduto.tipo.length > 50) {
        message.ERROR_BAD_REQUEST.field = '[Tipo] INVÁLIDO'
        return message.ERROR_BAD_REQUEST
    } else {
        return false
    }
}

const listarTiposProduto = async function () {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        let result = await tipoProdutoDAO.selectAllTipoProduto()

        if (result) {
            if (result.length > 0) {
                message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                message.DEFAULT_MESSAGE.response.count = result.length
                message.DEFAULT_MESSAGE.response.tiposProduto = result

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

const excluirTipoProduto = async function (id) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        let resultBuscarID = await buscarTipoProduto(id)

        if (resultBuscarID.status) {
            let result = await tipoProdutoDAO.deleteTipoProduto(id)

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
    inserirNovoTipoProduto,
    buscarTipoProduto,
    atualizarTipoProduto,
    listarTiposProduto,
    excluirTipoProduto
}