const configMessages = require('../modulo/configMessages.js')
const tamanhoDAO = require('../../model/DAO/tamanho/tamanho.js')

const inserirNovoTamanho = async function (tamanho, contentType) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        if (String(contentType).toUpperCase() == 'APPLICATION/JSON'.toUpperCase()) {
            let validar = await validarTamanho(tamanho)

            if (validar) {
                return validar // 400
            } else {
                let result = await tamanhoDAO.insertTamanho(tamanho)

                if (result) {
                    tamanho.id = result
                    message.DEFAULT_MESSAGE.status = message.SUCCESS_CREATED_ITEM.status
                    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_CREATED_ITEM.status_code
                    message.DEFAULT_MESSAGE.message = message.SUCCESS_CREATED_ITEM.message
                    message.DEFAULT_MESSAGE.response = tamanho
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

const buscarTamanho = async function (id) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        if (id == undefined || id == '' || id == null || isNaN(id)) {
            message.ERROR_BAD_REQUEST.field = '[ID] Inválido'
            return message.ERROR_BAD_REQUEST
        } else {
            let result = await tamanhoDAO.selectByIdTamanho(id)

            if (result && result.length > 0) {
                message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                message.DEFAULT_MESSAGE.response.tamanho = result

                return message.DEFAULT_MESSAGE // 200
            } else {
                return message.ERROR_NOT_FOUND // 404
            }
        }
    } catch (error) {
        return message.ERROR_INTERNAL_CONTROLER // 500 (Controller)
    }
}

const atualizarTamanho = async function (tamanho, id, contentType) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        if (String(contentType).toLocaleUpperCase() == 'APPLICATION/JSON') {
            let resultID = await buscarTamanho(id)

            if (resultID.status) {
                let validar = await validarTamanho(tamanho)

                if (!validar) {
                    tamanho.id = id

                    let result = await tamanhoDAO.updateTamanho(tamanho)

                    if (result) {
                        message.DEFAULT_MESSAGE.status = message.SUCCESS_UPDETED_ITEM.status
                        message.DEFAULT_MESSAGE.status_code = message.SUCCESS_UPDETED_ITEM.status_code
                        message.DEFAULT_MESSAGE.message = message.SUCCESS_UPDETED_ITEM.message
                        message.DEFAULT_MESSAGE.response = tamanho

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

const validarTamanho = async function (tamanho) {
    let message = JSON.parse(JSON.stringify(configMessages))

    if (tamanho.tamanho == undefined || tamanho.tamanho == null || tamanho.tamanho == '' || tamanho.tamanho.length > 10) {
        message.ERROR_BAD_REQUEST.field = '[Tamanho] INVÁLIDO'
        return message.ERROR_BAD_REQUEST
    } else if (tamanho.medida == undefined || tamanho.medida == null || tamanho.medida == '' || tamanho.medida.length > 20) {
        message.ERROR_BAD_REQUEST.field = '[Medida] INVÁLIDA'
        return message.ERROR_BAD_REQUEST
    } else if (tamanho.preco == undefined || tamanho.preco == null || tamanho.preco == '' || isNaN(tamanho.preco) || tamanho.preco < 0) {
        message.ERROR_BAD_REQUEST.field = '[Preco] INVÁLIDO'
        return message.ERROR_BAD_REQUEST
    } else {
        return false
    }
}

const listarTamanhos = async function () {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        let result = await tamanhoDAO.selectAllTamanho()

        if (result) {
            if (result.length > 0) {
                message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                message.DEFAULT_MESSAGE.response.count = result.length
                message.DEFAULT_MESSAGE.response.tamanhos = result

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

const excluirTamanho = async function (id) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        let resultBuscarID = await buscarTamanho(id)

        if (resultBuscarID.status) {
            let result = await tamanhoDAO.deleteTamanho(id)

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
    inserirNovoTamanho,
    buscarTamanho,
    atualizarTamanho,
    listarTamanhos,
    excluirTamanho
}