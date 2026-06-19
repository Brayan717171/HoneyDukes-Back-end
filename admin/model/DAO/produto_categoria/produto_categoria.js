/************************************************************************************
 * Objetivo: Arquivo responsável pelo CRUD no Banco de dados MySQL na tabela produto
 * Data 15/04/2026
 * Autor : Maxwillian
 * Versão :1.0
**************************************************************************************/

const knex = require('knex')
const knexConfig = require('../../../../shared/db/adapters/knex.js')
const knexConex = knex(knexConfig.development)

const insertProdutoCategoria = async function (produtoCategoria) {
    try {
        let sql = `
        INSERT INTO tbl_produto_categoria(
            id_produto,
            id_categoria)
        VALUES(
            ${produtoCategoria.id_produto},
            ${produtoCategoria.id_categoria}
            );`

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

const selectAllProdutoCategoria = async function () {
    let sql = `select * from tbl_produto_categoria`
    let result = await knexConex.raw(sql)

    if (Array.isArray(result)) {
        return result[0]
    } else {
        return false
    }
}

const selectByIdProdutoCategoria = async function (id) {
    try {
        let sql = `select * from tbl_produto_categoria where id= ${id}`
        let result = await knexConex.raw(sql)

        if (Array.isArray(result)) {
            return result[0]
        } else {
            return false
        }
    } catch (error) {
        return false
    }
}

const selectProdutosByIdCategoria = async function (idCategoria) {
    try {
        let sql = `SELECT tbl_produto.*
        FROM tbl_produto
        INNER JOIN tbl_produto_categoria
           ON tbl_produto.id = tbl_produto_categoria.id_produto
        INNER JOIN tbl_categoria
           ON tbl_categoria.id = tbl_produto_categoria.id_categoria
        WHERE tbl_categoria.id = ${idCategoria};`
        let result = await knexConex.raw(sql)

        if (Array.isArray(result)) {
            return result[0]
        } else {
            return false
        }
    } catch (error) {
        console.log(error)
        return false
    }
}

const selectCategoriaByIdProduto = async function (idProduto) {
    try {
        let sql = `SELECT tbl_categoria.*
        FROM tbl_categoria
        INNER JOIN tbl_produto_categoria
           ON tbl_categoria.id = tbl_produto_categoria.id_categoria
        WHERE tbl_produto_categoria.id_produto = ${idProduto};`
        let result = await knexConex.raw(sql)

        if (Array.isArray(result)) {
            return result[0]
        } else {
            return false
        }
    } catch (error) {
        console.log(error)
        return false
    }
}

const deleteProdutoCategoria = async function (id) {
    try {
        let sql = `DELETE FROM tbl_produto_categoria WHERE id = ${id};`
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

const deleteCategoriasByIDProduto = async function (idProduto) { 
    try {
        let sql = `DELETE FROM tbl_produto_categoria WHERE id_produto = ${idProduto};`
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
    insertProdutoCategoria,
    selectAllProdutoCategoria,
    selectByIdProdutoCategoria,
    selectProdutosByIdCategoria,
    selectCategoriaByIdProduto,
    deleteProdutoCategoria,
    deleteCategoriasByIDProduto
}