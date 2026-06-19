/************************************************************************************
 * Objetivo: Arquivo responsável pelo CRUD no Banco de dados MySQL na tabela Produto
 * Data 15/04/2026
 * Autor : Maxwillian
 * Versão :1.1 (Atualizado com INNER JOIN para trazer preço dinâmico)
**************************************************************************************/

const knex = require('knex')
const knexConfig = require('../../../../shared/db/adapters/knex.js')
const knexConex = knex(knexConfig.development)

const insertProduto = async function (produto) {
    try {
        let sql = `insert into tbl_produto (
    nome,
    descricao,
    quantidade_estoque,
    imagem_url,
    unidade_produto,
    quantidade_sabores,
    id_tamanho,
    id_tipo_produto
        )values(
         '${produto.nome}',
         '${produto.descricao}',
          ${produto.quantidade_estoque},
         '${produto.imagem_url}',
          ${produto.unidade_produto},
          ${produto.quantidade_sabores},
          ${produto.id_tamanho},
          ${produto.id_tipo_produto}
            )`

        let result = await knexConex.raw(sql)
        if (result) {
            return result[0].insertId
        } else {
            return false
        }

    } catch (error) {
        console.log(error)
        return false
    }
}
const selectAllProduto = async function() {
    try {
        // 1. Busca os produtos com tamanho e tipo
        let sqlProdutos = `
            SELECT 
                tbl_produto.*,
                tbl_tamanho.tamanho,
                tbl_tamanho.medida,
                tbl_tamanho.preco,
                tbl_tipo_produto.tipo
            FROM tbl_produto 
            INNER JOIN tbl_tamanho ON tbl_produto.id_tamanho = tbl_tamanho.id
            INNER JOIN tbl_tipo_produto ON tbl_produto.id_tipo_produto = tbl_tipo_produto.id
            ORDER BY tbl_produto.id DESC
        `
        let [produtos] = await knexConex.raw(sqlProdutos)

        if (!Array.isArray(produtos) || produtos.length === 0) return []

        // 2. Para cada produto, busca as categorias na tabela intermediária
        
        for (const produto of produtos) {
            let sqlCategorias = `
                SELECT tbl_categoria.id, tbl_categoria.nome, tbl_categoria.descricao
                FROM tbl_categoria
                INNER JOIN tbl_produto_categoria 
                    ON tbl_categoria.id = tbl_produto_categoria.id_categoria
                WHERE tbl_produto_categoria.id_produto = ${produto.id}
            `
            let [categorias] = await knexConex.raw(sqlCategorias)
            produto.categoria = categorias || []
        }

        return produtos

    } catch (error) {
        console.log(error)
        return false
    }
}

// ALTERADO: Adicionado INNER JOIN para também trazer o preço correto na busca por ID único
const selectByIdProduto = async function (id){
    try {
        let sql = `SELECT tbl_produto.*, tbl_tamanho.preco 
                   FROM tbl_produto 
                   INNER JOIN tbl_tamanho ON tbl_produto.id_tamanho = tbl_tamanho.id
                   WHERE tbl_produto.id = ${id}`
                   
        let result = await knexConex.raw(sql)

        if(Array.isArray(result)){
            return result[0]
        }else{
            return false
        }
    } catch (error) {
        console.log(error)
        return false
    }
}

const updateProduto = async function (produto) {
    try {
        let sql = `UPDATE tbl_produto SET
                   nome               = '${produto.nome}',
                   descricao          = '${produto.descricao}',
                   quantidade_estoque =  ${produto.quantidade_estoque},
                   imagem_url         = '${produto.imagem_url}',
                   unidade_produto    =  ${produto.unidade_produto},
                   quantidade_sabores =  ${produto.quantidade_sabores},
                   id_tamanho         =  ${produto.id_tamanho},
                   id_tipo_produto    =  ${produto.id_tipo_produto}
                   WHERE id = ${produto.id};`

        let result = await knexConex.raw(sql)

        if (result) {
            return true
        } else {
            return false
        }
    } catch (error) {
        console.log(error)
        return false
    }
}

const deleteProduto = async function (id) {
    try {
        let sql = `DELETE FROM tbl_produto WHERE id = ${id};`
        let result = await knexConex.raw(sql)

        if (result) {
            return result
        } else {
            return false
        }
    } catch (error) {
        console.log(error)
        return false
    }
}

module.exports = {
    insertProduto,
    selectAllProduto,
    selectByIdProduto,
    updateProduto,
    deleteProduto,
}