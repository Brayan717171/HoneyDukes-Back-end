/***********************************************************************************************
 *  Objetivo: Arquivo responsavel pela validação,tratamento e manipulação de dados
 *            para o CRUD de plataforma
 *  Data 10/06/2026
 *  Autor: Maxwillian Santana
 *  Versão: 1.0
 **********************************************************************************************/

const produtoDAO = require('../../model/DAO/produtos.js')
const configMessages = require('../modulo/configMessages.js')


const listarProdutos = async function () {
    let message = JSON.parse(JSON.stringify(configMessages))
    try {
        let result = await produtoDAO.selectAllProduto()
        if (result) {
            if (result.length > 0) {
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

module.exports = {
    listarProdutos
}