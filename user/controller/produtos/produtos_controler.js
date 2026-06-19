/***********************************************************************************************
 *  Objetivo: Arquivo responsavel pela validação, tratamento e manipulação de dados
 *            para o CRUD de produto
 *  Data 10/06/2026
 *  Autor: Maxwillian Santana
 *  Versão: 1.2
 **********************************************************************************************/

const produtoDAO = require('../../model/DAO/produtos.js')
const configMessages = require('../modulo/configMessages.js')

// Monta o objeto de um produto aninhando as informações de tamanho, tipo e categorias.
// Recebe um array de linhas retornadas pelo SQL (pode ter várias linhas por produto por causa do JOIN com categorias).
const montarObjProduto = (linhasProduto) => {
    // Retorna null se não houver linhas para processar
    if (!linhasProduto || linhasProduto.length === 0) return null

    // Usa apenas a primeira linha para os campos que não se repetem (dados do produto em si)
    const primeiraNha = linhasProduto[0]

    const produto = {
        id:               primeiraNha.id,
        nome:             primeiraNha.nome,
        descricao:        primeiraNha.descricao,
        qtdEstoque:       primeiraNha.quantidade_estoque,
        imagemUrl:        primeiraNha.imagem_url,
        unidadeProduto:   primeiraNha.unidade_produto,
        qtdSabores:       primeiraNha.quantidade_sabores,

        // Dados do tamanho vinculado ao produto
        tamanho: {
            id:     primeiraNha.tamanho_id,
            nome:   primeiraNha.tamanho,
            medida: primeiraNha.tamanho_medida,
            preco:  primeiraNha.tamanho_preco
        },

        // Dados do tipo do produto (ex: pizza, bebida, sobremesa)
        tipoProduto: {
            id:   primeiraNha.tipo_id,
            nome: primeiraNha.tipo_produto
        },

        // Categorias são extraídas de TODAS as linhas, pois o JOIN pode gerar uma linha por categoria
        // Filtra linhas com categoria_id nulo (produto sem categoria associada)
        categorias: linhasProduto
            .filter(linha => linha.categoria_id !== null)
            .map(linha => ({
                id:        linha.categoria_id,
                nome:      linha.categoria_nome,
                descricao: linha.categoria_descricao
            }))
    }

    return produto
}


// Agrupa as linhas retornadas pelo SQL pelo id do produto,
// e então constrói o objeto de cada produto a partir do seu grupo de linhas.
// Necessário porque o JOIN com categorias repete os dados do produto para cada categoria.
const agruparEMontarProdutos = (linhas) => {
    // Cria um mapa { [id_produto]: [linha1, linha2, ...] }
    const mapaPorId = {}

    for (const linha of linhas) {
        if (!mapaPorId[linha.id]) {
            mapaPorId[linha.id] = []
        }
        mapaPorId[linha.id].push(linha)
    }

    // Para cada grupo de linhas do mesmo produto, monta o objeto final
    return Object.values(mapaPorId).map(grupoDeLinhlas => montarObjProduto(grupoDeLinhlas))
}

// Helper para respostas simples (sem aninhamento)
const buildResponse = (result, message) => {
    if (result === undefined || result === null || result === false) {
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

//  para respostas com produto aninhado (tamanho + tipo + categorias)
const buildResponseAninhado = (rows, message) => {
    if (rows === undefined || rows === null || rows === false) {
        return message.ERROR_INTERNAL_SEVER_MODEL
    }
    if (rows.length === 0) {
        return message.ERROR_NOT_FOUND
    }
    const produtos = agruparEMontarProdutos(rows)
    message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
    message.DEFAULT_MESSAGE.response.count = produtos.length
    message.DEFAULT_MESSAGE.response.produto = produtos
    return message.DEFAULT_MESSAGE
}

// GET /produtos — lista todos com tamanho, tipo e categorias aninhados
const listarProdutos = async function () {
    let message = JSON.parse(JSON.stringify(configMessages))
    try {
        let result = await produtoDAO.selectAllProduto()
        return buildResponseAninhado(result, message)
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_CONTROLER
    }
}

// GET /produtos/categoria/:id — filtra por ID da categoria
const filtrarProdutoCategoriaID = async function (id) {
    let message = JSON.parse(JSON.stringify(configMessages))
    try {
        let result = await produtoDAO.selectProdutoByCategoria(id)
        return buildResponse(result, message)
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_CONTROLER
    }
}

// GET /produtos/sabor/:id — filtra por ID do sabor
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

// GET /produtos/:id — busca produto completo por ID com tamanho, tipo e categorias
const filtrarProdutoID = async function (id) {
    let message = JSON.parse(JSON.stringify(configMessages))
    try {
        let result = await produtoDAO.selectProdutoCompleto(id)
        return buildResponseAninhado(result, message)
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_CONTROLER
    }
}

// GET /produtos/estoque/baixo — produtos com menos de 30 unidades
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

// GET /produtos/categoria/:nome — filtra por nome da categoria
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

// GET /produtos/tipo/:tipo — filtra por tipo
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

// GET /produtos/sabor/:nome — filtra por nome do sabor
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

// GET /produtos/tamanho/:tamanho — filtra por tamanho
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

// GET /produtos/estoque — produtos com estoque disponível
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

// GET /produtos/sabores/varios — produtos com mais de um sabor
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

// GET /produtos/preco?min=X&max=Y — filtra por faixa de preço
const filtrarProdutosPreco = async function (precoMin, precoMax) {
    let message = JSON.parse(JSON.stringify(configMessages))
    try {
        let result = await produtoDAO.selectProdutosByPreco(precoMin, precoMax)
        return buildResponse(result, message)
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_CONTROLER
    }
}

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
    filtrarProdutosPreco,
    agruparEMontarProdutos
}