/************************************************************************************
 * Objetivo: Arquivo responsável pelo CRUD no Banco de dados MySQL na tabela Produto
 * Data 11/06/2026
 * Autor : Maxwillian e Brayan
 * Versão :1.2
**************************************************************************************/

const knex = require('knex')
const knexConfig = require('../../../shared/db/adapters/knex.js')
const knexConex = knex(knexConfig.development)


// Busca todos os produtos com tamanho, tipo e categorias aninhados
const selectAllProduto = async function () {
    let sql = `
        select
            tbl_produto.id,
            tbl_produto.nome,
            tbl_produto.descricao,
            tbl_produto.quantidade_estoque,
            tbl_produto.imagem_url,
            tbl_produto.unidade_produto,
            tbl_produto.quantidade_sabores,
            tbl_tamanho.id             as tamanho_id,
            tbl_tamanho.tamanho        as tamanho,
            tbl_tamanho.medida         as tamanho_medida,
            tbl_tamanho.preco          as tamanho_preco,
            tbl_tipo_produto.id        as tipo_id,
            tbl_tipo_produto.tipo      as tipo_produto,
            tbl_categoria.id           as categoria_id,
            tbl_categoria.nome         as categoria_nome,
            tbl_categoria.descricao    as categoria_descricao
        from tbl_produto
        inner join tbl_tamanho
            on tbl_produto.id_tamanho = tbl_tamanho.id
        inner join tbl_tipo_produto
            on tbl_produto.id_tipo_produto = tbl_tipo_produto.id
        left join tbl_produto_categoria
            on tbl_produto.id = tbl_produto_categoria.id_produto
        left join tbl_categoria
            on tbl_produto_categoria.id_categoria = tbl_categoria.id
        order by tbl_produto.id
    `
    let result = await knexConex.raw(sql)

    if (Array.isArray(result)) {
        return result[0]
    } else {
        return false
    }
}

// Busca produtos filtrando pelo ID da categoria
const selectProdutoByCategoria = async function (categoria) {
    let sql = `
        select
            tbl_produto.id,
            tbl_produto.nome,
            tbl_categoria.nome as nome_categoria,
            tbl_categoria.descricao as descricao_categoria
        from tbl_produto
        inner join tbl_produto_categoria
            on tbl_produto.id = tbl_produto_categoria.id_produto
        inner join tbl_categoria
            on tbl_produto_categoria.id_categoria = tbl_categoria.id
        where tbl_categoria.id = ?
        order by tbl_produto.nome, tbl_categoria.nome
    `
    let result = await knexConex.raw(sql, [categoria])

    if (Array.isArray(result)) {
        return result[0]
    } else {
        return false
    }
}

// Busca produtos filtrando pelo ID do sabor
const selectProdutoBySabor = async function (sabor) {
    let sql = `
        select
            tbl_produto.id,
            tbl_produto.nome,
            tbl_sabor.nome as nome_sabor
        from tbl_produto
        inner join tbl_produto_sabor
            on tbl_produto.id = tbl_produto_sabor.id_produto
        inner join tbl_sabor
            on tbl_produto_sabor.id_sabor = tbl_sabor.id
        where tbl_sabor.id = ?
        order by tbl_produto.nome, tbl_sabor.nome
    `
    let result = await knexConex.raw(sql, [sabor])

    if (Array.isArray(result)) {
        return result[0]
    } else {
        return false
    }
}

// Busca produto completo por ID com tamanho, tipo e categorias
const selectProdutoCompleto = async function (idProduto) {
    let sql = `
        select
            tbl_produto.id,
            tbl_produto.nome,
            tbl_produto.descricao,
            tbl_produto.quantidade_estoque,
            tbl_produto.imagem_url,
            tbl_produto.unidade_produto,
            tbl_produto.quantidade_sabores,
            tbl_tamanho.id             as tamanho_id,
            tbl_tamanho.tamanho        as tamanho,
            tbl_tamanho.medida         as tamanho_medida,
            tbl_tamanho.preco          as tamanho_preco,
            tbl_tipo_produto.id        as tipo_id,
            tbl_tipo_produto.tipo      as tipo_produto,
            tbl_categoria.id           as categoria_id,
            tbl_categoria.nome         as categoria_nome,
            tbl_categoria.descricao    as categoria_descricao
        from tbl_produto
        inner join tbl_tamanho
            on tbl_produto.id_tamanho = tbl_tamanho.id
        inner join tbl_tipo_produto
            on tbl_produto.id_tipo_produto = tbl_tipo_produto.id
        left join tbl_produto_categoria
            on tbl_produto.id = tbl_produto_categoria.id_produto
        left join tbl_categoria
            on tbl_produto_categoria.id_categoria = tbl_categoria.id
        where tbl_produto.id = ?
        order by tbl_produto.id
    `
    let result = await knexConex.raw(sql, [idProduto])

    if (Array.isArray(result)) {
        return result[0]
    } else {
        return false
    }
}

// Busca produtos com estoque baixo (menos de 30 unidades)
const selectProdutoEstoqueBaixo = async function () {
    let sql = `
        select
            tbl_produto.id,
            tbl_produto.nome,
            tbl_produto.quantidade_estoque
        from tbl_produto
        where tbl_produto.quantidade_estoque < 30
        order by tbl_produto.quantidade_estoque asc
    `
    let result = await knexConex.raw(sql)

    if (Array.isArray(result)) {
        return result[0]
    } else {
        return false
    }
}

// Busca produtos filtrando pelo NOME da categoria
const selectProdutoPorCategoria = async function (categoria) {
    let sql = `
        select
            tbl_produto.id,
            tbl_produto.nome,
            tbl_categoria.nome as categoria
        from tbl_produto
        inner join tbl_produto_categoria
            on tbl_produto.id = tbl_produto_categoria.id_produto
        inner join tbl_categoria
            on tbl_produto_categoria.id_categoria = tbl_categoria.id
        where tbl_categoria.nome = ?
    `
    let result = await knexConex.raw(sql, [categoria])

    if (Array.isArray(result)) {
        return result[0]
    } else {
        return false
    }
}

// Busca produtos filtrando pelo tipo
const selectProdutoPorTipo = async function (tipo) {
    let sql = `
        select
            tbl_produto.id,
            tbl_produto.nome,
            tbl_tipo_produto.tipo
        from tbl_produto
        inner join tbl_tipo_produto
            on tbl_produto.id_tipo_produto = tbl_tipo_produto.id
        where tbl_tipo_produto.tipo = ?
    `
    let result = await knexConex.raw(sql, [tipo])

    if (Array.isArray(result)) {
        return result[0]
    } else {
        return false
    }
}

// Busca produtos filtrando pelo NOME do sabor
const selectProdutoPorSabor = async function (sabor) {
    let sql = `
        select
            tbl_produto.id,
            tbl_produto.nome,
            tbl_sabor.nome as sabor
        from tbl_produto
        inner join tbl_produto_sabor
            on tbl_produto.id = tbl_produto_sabor.id_produto
        inner join tbl_sabor
            on tbl_produto_sabor.id_sabor = tbl_sabor.id
        where tbl_sabor.nome = ?
    `
    let result = await knexConex.raw(sql, [sabor])

    if (Array.isArray(result)) {
        return result[0]
    } else {
        return false
    }
}

// Busca produtos filtrando pelo tamanho
const selectProdutoByTamanho = async function (tamanho) {
    let sql = `
        select
            tbl_produto.id,
            tbl_produto.nome,
            tbl_tamanho.tamanho,
            tbl_tamanho.medida
        from tbl_produto
        inner join tbl_tamanho
            on tbl_produto.id_tamanho = tbl_tamanho.id
        where tbl_tamanho.tamanho = ?
    `
    let result = await knexConex.raw(sql, [tamanho])

    if (Array.isArray(result)) {
        return result[0]
    } else {
        return false
    }
}

// Busca todos os produtos com estoque disponível
const selectProdutosEmEstoque = async function () {
    let sql = `
        select
            id,
            nome,
            quantidade_estoque
        from tbl_produto
        where quantidade_estoque > 0
    `
    let result = await knexConex.raw(sql)

    if (Array.isArray(result)) {
        return result[0]
    } else {
        return false
    }
}

// Busca produtos com mais de um sabor disponível
const selectProdutosComMaisDeUmSabor = async function () {
    let sql = `
        select
            id,
            nome,
            quantidade_sabores
        from tbl_produto
        where quantidade_sabores > 1
    `
    let result = await knexConex.raw(sql)

    if (Array.isArray(result)) {
        return result[0]
    } else {
        return false
    }
}

// Busca produtos ordenados por preço (faixa opcional)
const selectProdutosByPreco = async function (precoMin, precoMax) {
    let params = []
    let whereClause = ''

    if (precoMin !== undefined && precoMax !== undefined) {
        whereClause = 'where tbl_tamanho.preco between ? and ?'
        params = [precoMin, precoMax]
    }

    let sql = `
        select
            tbl_produto.id,
            tbl_produto.nome,
            tbl_tamanho.preco
        from tbl_produto
        inner join tbl_tamanho
            on tbl_produto.id_tamanho = tbl_tamanho.id
        ${whereClause}
        order by tbl_tamanho.preco desc
    `
    let result = await knexConex.raw(sql, params)

    if (Array.isArray(result)) {
        return result[0]
    } else {
        return false
    }
}


module.exports = {
    selectAllProduto,
    selectProdutoByCategoria,
    selectProdutoBySabor,
    selectProdutoCompleto,
    selectProdutoEstoqueBaixo,
    selectProdutoPorCategoria,
    selectProdutoPorTipo,
    selectProdutoPorSabor,
    selectProdutoByTamanho,
    selectProdutosEmEstoque,
    selectProdutosComMaisDeUmSabor,
    selectProdutosByPreco
}