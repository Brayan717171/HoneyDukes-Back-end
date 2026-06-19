const knex = require('knex')
const knexConfig = require('../../../../shared/db/adapters/knex.js')
const knexConex = knex(knexConfig.development)

const insertSabor = async function (sabor) {
    try {
        let sql = `INSERT INTO tbl_sabor(
            nome)
        VALUES(
            '${sabor.nome}');`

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

const updateSabor = async function (sabor) {
    try {
        let sql = `UPDATE tbl_sabor SET
                   nome = '${sabor.nome}'
                   WHERE id = ${sabor.id};`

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

const selectByIdSabor = async function (id) {
    try {
        let sql = `SELECT * FROM tbl_sabor WHERE id = ${id};`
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

const selectAllSabor = async function () {
    try {
        let sql = `SELECT * FROM tbl_sabor;`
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

const deleteSabor = async function (id) {
    try {
        let sql = `DELETE FROM tbl_sabor WHERE id = ${id};`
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
    insertSabor,
    updateSabor,
    selectByIdSabor,
    selectAllSabor,
    deleteSabor
}