/************************************************************************************
 * Objetivo: Arquivo responsável pelo CRUD no Banco de dados MySQL na tabela Sabor
 * Data: 11/06/2026
 * Autor: Pedro Rodrigues
 * Versão: 1.0
**************************************************************************************/

const knex = require('knex')
const knexConfig = require('../../database_config_knex/knexFile.js')
const knexConex = knex(knexConfig.development)

const insertSabor = async function (sabor) {

    try { 
        let sql = `insert into tbl_sabor (
        nome
        )values(
        '${sabor.nome}'
        )`

        let result = await knexConex.raw(sql)
        if (result) {
            return result[0].insertId
        } else {
            console.log()
            return false
        }
        
    } catch (error) {
        console.log(error);
        return false
    }

}

module.exports = {
    insertSabor
}