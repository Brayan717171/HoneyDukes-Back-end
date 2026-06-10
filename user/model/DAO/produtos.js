/************************************************************************************
 * Objetivo: Arquivo responsável pelo CRUD no Banco de dados MySQL na tabela Filme
 * Data 15/04/2026
 * Autor : Maxwillian
 * Versão :1.0
**************************************************************************************/

const knex = require('knex')
const knexConfig = require('../database_config_knex/knexFile.js')
const knexConex = knex(knexConfig.development)


const selectAllProduto = async function() {

    let sql = `select * from tbl_produto`
    let result = await knexConex.raw(sql)

    if(Array.isArray(result)){
        return result[0]
    }else{
        return false
    }
}

module.exports = {
    selectAllProduto
}