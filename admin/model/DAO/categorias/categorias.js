const knex = require('knex')
const knexConfig = require('../../database_config_knex/knexFile.js')
const knexConex = knex(knexConfig.development)

const insertCategoria = async function (categoria) {
    try {
        let descricao = categoria.descricao ? `'${categoria.descricao}'` : 'NULL'

        let sql = `INSERT INTO tbl_categoria(
            nome,
            descricao)
        VALUES(
            '${categoria.nome}',
            ${descricao});`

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

const updateCategoria = async function (categoria) {
    try {
        let descricao = categoria.descricao ? `'${categoria.descricao}'` : 'NULL'

        let sql = `UPDATE tbl_categoria SET
                   nome      = '${categoria.nome}',
                   descricao = ${descricao}
                   WHERE id  = ${categoria.id};`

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

const selectByIdCategoria = async function (id) {
    try {
        let sql = `SELECT * FROM tbl_categoria WHERE id = ${id};`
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

const selectAllCategoria = async function () {
    try {
        let sql = `SELECT * FROM tbl_categoria;`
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

const deleteCategoria = async function (id) {
    try {
        let sql = `DELETE FROM tbl_categoria WHERE id = ${id};`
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
    insertCategoria,
    updateCategoria,
    selectByIdCategoria,
    selectAllCategoria,
    deleteCategoria
}