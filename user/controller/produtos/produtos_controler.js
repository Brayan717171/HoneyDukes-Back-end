/***********************************************************************************************
 *  Objetivo: Arquivo responsavel pela validação, tratamento e manipulação de dados
 *            para o CRUD de produto
 *  Data 10/06/2026
 *  Autor: Maxwillian Santana
 *  Versão: 1.1
 **********************************************************************************************/

const produtoDAO = require('../../model/DAO/produtos.js')
const configMessages = require('../modulo/configMessages.js')

// para evitar repetição de lógica de resposta
const buildResponse = (result, message) => {
    if (result === undefined || result === null) {
        return message.ERROR_INTERNAL_SEVER_MODEL
    }
    if (result.length === 0) {
        return message.ERROR_NOT_FOUND
    }
    message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
    message.DEFAULT_MESSAGE.response.count = result.length
    message.DEFAULT_MESSAGE.response.produto = result
    return message.DEFAULT_MESSAGE
}

const listarProdutos = async function () {
    let message = JSON.parse(JSON.stringify(configMessages))
    try {
        let result = await produtoDAO.selectAllProduto()
        return buildResponse(result, message)
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_CONTROLER
    }
}

const filtrarProdutoCategoriaID = async function (id) {  // recebe parâmetro
    let message = JSON.parse(JSON.stringify(configMessages))
    try {
        let result = await produtoDAO.selectProdutoByCategoria(id)  // passa parâmetro
        return buildResponse(result, message)
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_CONTROLER
    }
}

const filtrarProdutoSaborID = async function (id) {
    let message = JSON.parse(JSON.stringify(configMessages))
    try {
        let result = await produtoDAO.selectProdutoBySabor(id)
        return buildResponse(result, message)
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_CONTROLER
    }
}

const filtrarProdutoID = async function (id) {
    let message = JSON.parse(JSON.stringify(configMessages))
    try {
        let result = await produtoDAO.selectProdutoCompleto(id)
        return buildResponse(result, message)
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_CONTROLER
    }
}

const filtrarEstoqueBaixo = async function () {
    let message = JSON.parse(JSON.stringify(configMessages))
    try {
        let result = await produtoDAO.selectProdutoEstoqueBaixo()
        return buildResponse(result, message)
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_CONTROLER
    }
}

const filtrarProdutoNomeCategoria = async function (nomeCategoria) {
    let message = JSON.parse(JSON.stringify(configMessages))
    try {
        let result = await produtoDAO.selectProdutoPorCategoria(nomeCategoria)
        return buildResponse(result, message)
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_CONTROLER
    }
}

const filtrarProdutoTipo = async function (tipo) {
    let message = JSON.parse(JSON.stringify(configMessages))
    try {
        let result = await produtoDAO.selectProdutoPorTipo(tipo)
        return buildResponse(result, message)
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_CONTROLER
    }
}

const filtrarProdutoNomeSabor = async function (nomeSabor) {
    let message = JSON.parse(JSON.stringify(configMessages))
    try {
        let result = await produtoDAO.selectProdutoPorSabor(nomeSabor)
        return buildResponse(result, message)
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_CONTROLER
    }
}

const filtrarProdutoTamanho = async function (tamanho) {
    let message = JSON.parse(JSON.stringify(configMessages))
    try {
        let result = await produtoDAO.selectProdutoByTamanho(tamanho)
        return buildResponse(result, message)
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_CONTROLER
    }
}

const filtrarProdutoEstoque = async function () {
    let message = JSON.parse(JSON.stringify(configMessages))
    try {
        let result = await produtoDAO.selectProdutosEmEstoque()
        return buildResponse(result, message)
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_CONTROLER
    }
}

const filtrarProdutosVariosSabores = async function () {
    let message = JSON.parse(JSON.stringify(configMessages))
    try {
        let result = await produtoDAO.selectProdutosComMaisDeUmSabor()
        return buildResponse(result, message)
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_CONTROLER
    }
}

const filtrarProdutosPreco = async function (precoMin, precoMax) {  // faixa de preço
    let message = JSON.parse(JSON.stringify(configMessages))
    try {
        let result = await produtoDAO.selectProdutosByPreco(precoMin, precoMax)
        return buildResponse(result, message)
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_CONTROLER
    }
}

// Exportando as funções
module.exports = {
    listarProdutos,
    filtrarProdutoCategoriaID,
    filtrarProdutoSaborID,
    filtrarProdutoID,
    filtrarEstoqueBaixo,
    filtrarProdutoNomeCategoria,
    filtrarProdutoTipo,
    filtrarProdutoNomeSabor,
    filtrarProdutoTamanho,
    filtrarProdutoEstoque,
    filtrarProdutosVariosSabores,
    filtrarProdutosPreco
}