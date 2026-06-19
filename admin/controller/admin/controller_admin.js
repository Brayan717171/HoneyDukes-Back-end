const configMessages = require('../modulo/configMessages.js')
const adminDAO = require('../../model/DAO/admin/admin.js')
const jwt = require('../../middleware/middlewareJWT.js')

const autenticarAdmin = async function (admin, contentType) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        if (String(contentType).toUpperCase() == 'APPLICATION/JSON'.toUpperCase()) {
            
            if (admin.email == undefined || admin.email == null || admin.email == '') {
                message.ERROR_BAD_REQUEST.field = '[EMAIL] INVÁLIDO'
                return message.ERROR_BAD_REQUEST
            } else if (admin.senha == undefined || admin.senha == null || admin.senha == '') {
                message.ERROR_BAD_REQUEST.field = '[SENHA] INVÁLIDA'
                return message.ERROR_BAD_REQUEST
            }

        // Busca no banco um administrador com o email e senha informados
        let dadosAdmin = await adminDAO.selectAuthByPassword(admin.email, admin.senha)

        // Verifica se encontrou algum administrador
        if (dadosAdmin && dadosAdmin.length > 0) {
            
            // Gera um token JWT usando o id do administrador encontrado
            let tokenAdmin = await jwt.createJWT(dadosAdmin[0].id)
            
            console.log('Token gerado:', tokenAdmin)

            // Define o status de sucesso na mensagem de resposta
            message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
            message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code

            // Adiciona o id do administrador na resposta
            message.DEFAULT_MESSAGE.response.id = dadosAdmin[0].id
            
            // Adiciona o email do administrador na resposta
            message.DEFAULT_MESSAGE.response.email = dadosAdmin[0].email
            
            // Adiciona o token JWT gerado na resposta
            message.DEFAULT_MESSAGE.response.token = tokenAdmin

            // Retorna a resposta com sucesso e os dados do administrador autenticado
            return message.DEFAULT_MESSAGE // 200
        } else {
                return message.ERROR_NOT_FOUND // 404
            }
        } else {
            return message.ERROR_CONTENT_TYPE // 415
        }
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_CONTROLER // 500
    }
}

const inserirNovoAdmin = async function (admin, contentType) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        if (String(contentType).toUpperCase() == 'APPLICATION/JSON'.toUpperCase()) {
            let validar = await validarAdmin(admin)

            if (validar) {
                return validar // 400
            } else {
                let result = await adminDAO.insertAdmin(admin)

                if (result) {
                    admin.id = result
                    message.DEFAULT_MESSAGE.status = message.SUCCESS_CREATED_ITEM.status
                    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_CREATED_ITEM.status_code
                    message.DEFAULT_MESSAGE.message = message.SUCCESS_CREATED_ITEM.message
                    message.DEFAULT_MESSAGE.response = admin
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

const buscarAdmin = async function (id) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        if (id == undefined || id == '' || id == null || isNaN(id)) {
            message.ERROR_BAD_REQUEST.field = '[ID] Inválido'
            return message.ERROR_BAD_REQUEST
        } else {
            let result = await adminDAO.selectByIdAdmin(id)

            if (result && result.length > 0) {
                message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                message.DEFAULT_MESSAGE.response.admin = result

                return message.DEFAULT_MESSAGE // 200
            } else {
                return message.ERROR_NOT_FOUND // 404
            }
        }
    } catch (error) {
        return message.ERROR_INTERNAL_CONTROLER // 500 (Controller)
    }
}

const atualizarAdmin = async function (admin, id, contentType) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        if (String(contentType).toLocaleUpperCase() == 'APPLICATION/JSON') {
            let resultID = await buscarAdmin(id)

            if (resultID.status) {
                let validar = await validarAdmin(admin)

                if (!validar) {
                    admin.id = id

                    let result = await adminDAO.updateAdmin(admin)

                    if (result) {
                        message.DEFAULT_MESSAGE.status = message.SUCCESS_UPDETED_ITEM.status
                        message.DEFAULT_MESSAGE.status_code = message.SUCCESS_UPDETED_ITEM.status_code
                        message.DEFAULT_MESSAGE.message = message.SUCCESS_UPDETED_ITEM.message
                        message.DEFAULT_MESSAGE.response = admin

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

const validarAdmin = async function (admin) {
    let message = JSON.parse(JSON.stringify(configMessages))

    if (admin.nome == undefined || admin.nome == null || admin.nome == '' || admin.nome.length > 150) {
        message.ERROR_BAD_REQUEST.field = '[Nome] INVÁLIDO'
        return message.ERROR_BAD_REQUEST
    } else if (admin.email == undefined || admin.email == null || admin.email == '' || admin.email.length > 255) {
        message.ERROR_BAD_REQUEST.field = '[Email] INVÁLIDO'
        return message.ERROR_BAD_REQUEST
    } else if (admin.senha == undefined || admin.senha == null || admin.senha == '' || admin.senha.length > 255) {
        message.ERROR_BAD_REQUEST.field = '[Senha] INVÁLIDA'
        return message.ERROR_BAD_REQUEST
    } else {
        return false
    }
}

const listarAdmins = async function () {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        let result = await adminDAO.selectAllAdmin()

        if (result) {
            if (result.length > 0) {
                message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                message.DEFAULT_MESSAGE.response.count = result.length
                message.DEFAULT_MESSAGE.response.admins = result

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

const excluirAdmin = async function (id) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
        let resultBuscarID = await buscarAdmin(id)

        if (resultBuscarID.status) {
            let result = await adminDAO.deleteAdmin(id)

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
    autenticarAdmin,
    inserirNovoAdmin,
    buscarAdmin,
    atualizarAdmin,
    listarAdmins,
    excluirAdmin
}