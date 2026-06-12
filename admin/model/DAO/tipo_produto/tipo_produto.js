const knex = require('knex')
const knexConfig = require('../../database_config_knex/knexFile.js')
const knexConex = knex(knexConfig.development)

const insertTipoProduto = async function (tipoProduto) {
    try {
        let sql = `INSERT INTO tbl_tipo_produto(
            tipo)
        VALUES(
            '${tipoProduto.tipo}');`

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

const updateTipoProduto = async function (tipoProduto) {
    try {
        let sql = `UPDATE tbl_tipo_produto SET
                   tipo = '${tipoProduto.tipo}'
                   WHERE id = ${tipoProduto.id};`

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

const selectByIdTipoProduto = async function (id) {
    try {
        let sql = `SELECT * FROM tbl_tipo_produto WHERE id = ${id};`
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

const selectAllTipoProduto = async function () {
    try {
        let sql = `SELECT * FROM tbl_tipo_produto;`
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

const deleteTipoProduto = async function (id) {
    try {
        let sql = `DELETE FROM tbl_tipo_produto WHERE id = ${id};`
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
    insertTipoProduto,
    updateTipoProduto,
    selectByIdTipoProduto,
    selectAllTipoProduto,
    deleteTipoProduto
}