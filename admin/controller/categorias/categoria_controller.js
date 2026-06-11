const configMessages = require('../modulo/configMessages.js')
const categoriaDAO = require('../../model/DAO/categorias/categorias.js')

const inserirNovaCategoria = async function (categoria, contentType) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        if (String(contentType).toUpperCase() == 'APPLICATION/JSON'.toUpperCase()) {
            let validar = await validarCategoria(categoria)

            if (validar) {
                return validar // 400
            } else {
                let result = await categoriaDAO.insertCategoria(categoria)

                if (result) {
                    categoria.id = result
                    message.DEFAULT_MESSAGE.status = message.SUCCESS_CREATED_ITEM.status
                    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_CREATED_ITEM.status_code
                    message.DEFAULT_MESSAGE.message = message.SUCCESS_CREATED_ITEM.message
                    message.DEFAULT_MESSAGE.response = categoria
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

const buscarCategoria = async function (id) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        if (id == undefined || id == '' || id == null || isNaN(id)) {
            message.ERROR_BAD_REQUEST.field = '[ID] Inválido'
            return message.ERROR_BAD_REQUEST
        } else {
            let result = await categoriaDAO.selectByIdCategoria(id)

            if (result && result.length > 0) {
                message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                message.DEFAULT_MESSAGE.response.categoria = result

                return message.DEFAULT_MESSAGE // 200
            } else {
                return message.ERROR_NOT_FOUND // 404
            }
        }
    } catch (error) {
        return message.ERROR_INTERNAL_CONTROLER // 500 (Controller)
    }
}

const atualizarCategoria = async function (categoria, id, contentType) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        if (String(contentType).toLocaleUpperCase() == 'APPLICATION/JSON') {
            let resultID = await buscarCategoria(id)

            if (resultID.status) {
                let validar = await validarCategoria(categoria)

                if (!validar) {
                    categoria.id = id

                    let result = await categoriaDAO.updateCategoria(categoria)

                    if (result) {
                        message.DEFAULT_MESSAGE.status = message.SUCCESS_UPDETED_ITEM.status
                        message.DEFAULT_MESSAGE.status_code = message.SUCCESS_UPDETED_ITEM.status_code
                        message.DEFAULT_MESSAGE.message = message.SUCCESS_UPDETED_ITEM.message
                        message.DEFAULT_MESSAGE.response = categoria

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

const validarCategoria = async function (categoria) {
    let message = JSON.parse(JSON.stringify(configMessages))

    if (categoria.nome == undefined || categoria.nome == null || categoria.nome == '' || categoria.nome.length > 150) {
        message.ERROR_BAD_REQUEST.field = '[Nome] INVÁLIDO'
        return message.ERROR_BAD_REQUEST
    } else if (categoria.descricao != undefined && categoria.descricao != null && typeof categoria.descricao !== 'string') {
        message.ERROR_BAD_REQUEST.field = '[Descrição] INVÁLIDA'
        return message.ERROR_BAD_REQUEST
    } else {
        return false
    }
}

const listarCategorias = async function () {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        let result = await categoriaDAO.selectAllCategoria()

        if (result) {
            if (result.length > 0) {
                message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                message.DEFAULT_MESSAGE.response.count = result.length
                message.DEFAULT_MESSAGE.response.categorias = result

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

const excluirCategoria = async function (id) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        let resultBuscarID = await buscarCategoria(id)

        if (resultBuscarID.status) {
            let result = await categoriaDAO.deleteCategoria(id)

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
    inserirNovaCategoria,
    buscarCategoria,
    atualizarCategoria,
    listarCategorias,
    excluirCategoria
}