/***********************************************************************************************
 *  Objetivo: Arquivo responsavel pela manipulação dos sabores
 *            para o CRUD da plataforma
 *  Data 11/06/2026
 *  Autor: Pedro Rodrigues
 *  Versão: 1.0
 **********************************************************************************************/

const configMessages = require('../modulo/configMessages.js')
const saborDAO = require('../../model/DAO/sabor/sabor.js')

const inserirNovoSabor =  async function (sabor, contentType) {
    let message = JSON.parse(JSON.stringify(configMessages))

    try {
            if (String(contentType).toUpperCase().includes('APPLICATION/JSON')) {
                let validar = await validarSabor(sabor)
    
                if (validar) {
                    return validar // 400
                } else {
                    let result = await saborDAO.insertSabor(sabor)
                    if (result) {
                        sabor.id = result
                        message.DEFAULT_MESSAGE.status = message.SUCCESS_CREATED_ITEM.status;
                        message.DEFAULT_MESSAGE.status_code = message.SUCCESS_CREATED_ITEM.status_code;
                        message.DEFAULT_MESSAGE.message = message.SUCCESS_CREATED_ITEM.message;
                        message.DEFAULT_MESSAGE.response = sabor
                    } else {
                        return message.ERROR_INTERNAL_SEVER_MODEL //500
                        
                    }
                    return message.DEFAULT_MESSAGE //200
                }
            } else {
                return message.ERROR_CONTENT_TYPE; //415
        }


        
    } catch (error) {
        return message.ERROR_INTERNAL_CONTROLER //500
    }

}

const validarSabor = async function (sabor) {
    let message = JSON.parse(JSON.stringify(configMessages))

    if (sabor.nome == undefined || sabor.nome == null || sabor.nome == '' || sabor.nome.length > 50) {
        message.ERROR_BAD_REQUEST.field = "[NOME] INVÁLIDO"
        return message.ERROR_BAD_REQUEST
    } else {
        return false
    }
}

module.exports = {
    inserirNovoSabor
}
