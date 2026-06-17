/***********************************************************************************************
 *  Objetivo: Arquivo responsavel pela manipulação de dados no banco de dados
 *            para o CRUD de Produto e Sabor
 *  Data 17/06/2026
 *  Autor: Brayan
 *  Versão: 1.0
 **********************************************************************************************/

const knex = require('knex')
const knexConfig = require('../../database_config_knex/knexFile.js')
const knexConex = knex(knexConfig.development)

const insertProdutoSabor = async function (produtoSabor) {
    try {
        let sql = `INSERT INTO tbl_produto_sabor (
            id_produto,
            id_sabor
        ) VALUES (
            ${produtoSabor.id_produto},
            ${produtoSabor.id_sabor}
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

const selectAllProdutoSabor = async function () {
    try {
        let sql = `SELECT * FROM tbl_produto_sabor`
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

const selectByIdProdutoSabor = async function (id) {
    try {
        let sql = `SELECT * FROM tbl_produto_sabor WHERE id = ${id}`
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

const selectSaboresByIdProduto = async function (idProduto) {
    try {
        let sql = `SELECT 
                    tbl_produto_sabor.id,
                    tbl_sabor.id    AS id_sabor,
                    tbl_sabor.nome  AS sabor
                   FROM tbl_produto_sabor
                   INNER JOIN tbl_sabor ON tbl_sabor.id = tbl_produto_sabor.id_sabor
                   WHERE tbl_produto_sabor.id_produto = ${idProduto}`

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

const selectProdutosByIdSabor = async function (idSabor) {
    try {
        let sql = `SELECT 
                    tbl_produto_sabor.id,
                    tbl_produto.id   AS id_produto,
                    tbl_produto.nome AS produto
                   FROM tbl_produto_sabor
                   INNER JOIN tbl_produto ON tbl_produto.id = tbl_produto_sabor.id_produto
                   WHERE tbl_produto_sabor.id_sabor = ${idSabor}`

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

const deleteProdutoSabor = async function (id) {
    try {
        let sql = `DELETE FROM tbl_produto_sabor WHERE id = ${id}`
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

const deleteSaboresByIDProduto = async function (idProduto) {
    try {
        let sql = `DELETE FROM tbl_produto_sabor WHERE id_produto = ${idProduto}`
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
    insertProdutoSabor,
    selectAllProdutoSabor,
    selectByIdProdutoSabor,
    selectSaboresByIdProduto,
    selectProdutosByIdSabor,
    deleteProdutoSabor,
    deleteSaboresByIDProduto
}