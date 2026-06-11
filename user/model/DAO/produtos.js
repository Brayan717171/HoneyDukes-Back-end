/************************************************************************************
 * Objetivo: Arquivo responsável pelo CRUD no Banco de dados MySQL na tabela Produto
 * Data 11/06/2026
 * Autor : Maxwillian e Brayan
 * Versão :1.1
**************************************************************************************/

const knex = require('knex')
const knexConfig = require('../database_config_knex/knexFile.js')
const knexConex = knex(knexConfig.development)


// Busca todos os produtos cadastrados no banco, sem nenhum filtro
const selectAllProduto = async function() {

    let sql = `select * from tbl_produto`
    let result = await knexConex.raw(sql)

    if(Array.isArray(result)){
        return result[0]
    }else{
        return false
    }
}

// Busca produtos filtrando pelo ID da categoria
// Ex: passar o id 2 retorna todos os produtos que pertencem à categoria 2
const selectProdutoByCategoria = async function (categoria) {

    let sql =  `select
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
                order by tbl_produto.nome, tbl_categoria.nome`
    let result = await knexConex.raw(sql, [categoria]);

    if(Array.isArray(result)){
        return result[0]
    }else{
          return false
    }
}

// Busca produtos filtrando pelo ID do sabor
// Retorna o nome do produto junto com o sabor correspondente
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
        order by tbl_produto.nome, tbl_sabor.nome;
    `
    let result = await knexConex.raw(sql, [sabor])
    
    if(Array.isArray(result)){
        return result[0]
    }else{
        return false
    }
}

// Busca todas as informações de um produto específico pelo seu ID
// Traz dados completos: tipo, tamanho, medida, preço, estoque, sabores, etc.
const selectProdutoCompleto = async function (idProduto) {
    let sql = `
        select
            tbl_produto.id as id_produto,
            tbl_produto.nome as nome_produto,
            tbl_produto.descricao as descricao_produto,
            tbl_produto.quantidade_estoque,
            tbl_produto.imagem_url,
            tbl_produto.unidade_produto,
            tbl_produto.quantidade_sabores,
            tbl_tipo_produto.tipo as tipo_produto,
            tbl_tamanho.tamanho,
            tbl_tamanho.medida,
            tbl_tamanho.preco
        from tbl_produto
        inner join tbl_tipo_produto
            on tbl_produto.id_tipo_produto = tbl_tipo_produto.id
        inner join tbl_tamanho
            on tbl_produto.id_tamanho = tbl_tamanho.id
        where tbl_produto.id = ?
        order by tbl_produto.id;
    `
    let result = await knexConex.raw(sql, [idProduto])
    
    if(Array.isArray(result)){
        return result[0]
    }else{
        return false
    }
}

// Busca produtos com estoque baixo (menos de 50 unidades)
// Útil para saber quais produtos precisam ser repostos com urgência
const selectProdutoEstoqueBaixo = async function () {
    let sql = `
        select
            tbl_produto.id,
            tbl_produto.nome,
            tbl_produto.quantidade_estoque
        from tbl_produto
        where tbl_produto.quantidade_estoque < 50
        order by tbl_produto.quantidade_estoque asc;
    `
    let result = await knexConex.raw(sql)
    
    if(Array.isArray(result)){
        return result[0]
    }else{
        return false
    }
}

// Busca produtos filtrando pelo NOME da categoria (ex: 'Bebidas', 'Snacks')
// Diferente de selectProdutoByCategoria que filtra pelo ID, aqui usamos o nome mesmo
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
        where tbl_categoria.nome = ?;
    `
    let result = await knexConex.raw(sql, [categoria]);

    if(Array.isArray(result)){
        return result[0]
    }else{
        return false
    }
}

// Busca produtos filtrando pelo tipo (ex: 'Alimento', 'Suplemento')
// Útil para separar os produtos por tipo na tela
const selectProdutoPorTipo = async function (tipo) {
    let sql = `
        select
            tbl_produto.id,
            tbl_produto.nome,
            tbl_tipo_produto.tipo
        from tbl_produto
        inner join tbl_tipo_produto
            on tbl_produto.id_tipo_produto = tbl_tipo_produto.id
        where tbl_tipo_produto.tipo = ?;
    `
    let result = await knexConex.raw(sql, [tipo]);

    if(Array.isArray(result)){
        return result[0]
    }else{
        return false
    }
}

// Busca produtos filtrando pelo NOME do sabor (ex: 'morango', 'chocolate')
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
        where tbl_sabor.nome = ?;
    `
    let result = await knexConex.raw(sql, [sabor])
    
    if(Array.isArray(result)){
        return result[0]
    }else{
        return false
    }
}

// Busca produtos filtrando pelo tamanho (ex: 'p', 'm', 'g')
// Retorna o nome do produto com seu tamanho e medida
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

    if(Array.isArray(result)){
        return result[0]
    }else{
        return false
    }
}

// Busca todos os produtos que ainda têm unidades disponíveis no estoque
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

    if(Array.isArray(result)){
        return result[0]
    }else{
        return false
    }
}

// Busca todos os produtos que estão completamente esgotados (estoque zerado)
const selectProdutosEsgotados = async function () {
    let sql = `
        select
            id,
            nome
        from tbl_produto
        where quantidade_estoque = 0
    `
    let result = await knexConex.raw(sql)

    if(Array.isArray(result)){
        return result[0]
    }else{
        return false
    }
}

// Busca produtos que possuem mais de um sabor disponível
// Útil para destacar produtos com variedade de sabores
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

    if(Array.isArray(result)){
        return result[0]
    }else{
        return false
    }
}

// Busca todos os produtos ordenados do mais caro para o mais barato
// Bom para exibir uma listagem por faixa de preço
const selectProdutosByPreco = async function () {
    let sql = `
        select
            tbl_produto.id,
            tbl_produto.nome,
            tbl_tamanho.preco
        from tbl_produto
        inner join tbl_tamanho
            on tbl_produto.id_tamanho = tbl_tamanho.id
        order by tbl_tamanho.preco desc
    `
    let result = await knexConex.raw(sql)

    if(Array.isArray(result)){
        return result[0]
    }else{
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
    selectProdutosEsgotados,
    selectProdutosComMaisDeUmSabor,
    selectProdutosByPreco
}