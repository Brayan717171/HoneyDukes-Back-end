const knex = require('knex')
const knexConfig = require('../../database_config_knex/knexFile.js')
const knexConex = knex(knexConfig.development)

const insertTamanho = async function (tamanho) {
    try {
        let sql = `INSERT INTO tbl_tamanho(
            tamanho,
            medida,
            preco)
        VALUES(
            '${tamanho.tamanho}',
            '${tamanho.medida}',
             ${tamanho.preco});`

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

const updateTamanho = async function (tamanho) {
    try {
        let sql = `UPDATE tbl_tamanho SET
                   tamanho = '${tamanho.tamanho}',
                   medida  = '${tamanho.medida}',
                   preco   =  ${tamanho.preco}
                   WHERE id = ${tamanho.id};`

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

const selectByIdTamanho = async function (id) {
    try {
        let sql = `SELECT * FROM tbl_tamanho WHERE id = ${id};`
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

const selectAllTamanho = async function () {
    try {
        let sql = `SELECT * FROM tbl_tamanho;`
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

const deleteTamanho = async function (id) {
    try {
        let sql = `DELETE FROM tbl_tamanho WHERE id = ${id};`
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
    insertTamanho,
    updateTamanho,
    selectByIdTamanho,
    selectAllTamanho,
    deleteTamanho
}