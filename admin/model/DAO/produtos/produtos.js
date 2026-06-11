/************************************************************************************
 * Objetivo: Arquivo responsável pelo CRUD no Banco de dados MySQL na tabela Filme
 * Data 15/04/2026
 * Autor : Maxwillian
 * Versão :1.0
**************************************************************************************/

const knex = require('knex')
const knexConfig = require('../../database_config_knex/knexFile.js')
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
            console.log()
            return false
        }

    } catch (error) {
        console.log(error)
        return false
    }
}

const selectAllProduto = async function() {
    let sql = `select * from tbl_produto`
    let result = await knexConex.raw(sql)

    if(Array.isArray(result)){
        return result[0]
    }else{
        return false
    }
}

const selectByIdProduto = async function (id){
    try {
        let sql = `select * from tbl_produto where id= ${id}`
        let result = await knexConex.raw(sql)

        if(Array.isArray(result)){
            return result [0]
        }else{
            return false
        }
    } catch (error) {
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