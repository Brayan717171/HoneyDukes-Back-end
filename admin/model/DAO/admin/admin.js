const knex = require('knex')
const knexConfig = require('../../../../shared/db/adapters/knex.js')
const knexConex = knex(knexConfig.development)

const insertAdmin = async function (admin) {
    try {
        let sql = `INSERT INTO tbl_admin(
            nome,
            email,
            senha,
            data_cadastro)
        VALUES(
            '${admin.nome}',
            '${admin.email}',
            '${admin.senha}',
             NOW());`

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

const updateAdmin = async function (admin) {
    try {
        let sql = `UPDATE tbl_admin SET
                   nome  = '${admin.nome}',
                   email = '${admin.email}',
                   senha = '${admin.senha}'
                   WHERE id = ${admin.id};`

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

const selectByIdAdmin = async function (id) {
    try {
        let sql = `SELECT * FROM tbl_admin WHERE id = ${id};`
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

const selectAllAdmin = async function () {
    try {
        let sql = `SELECT * FROM tbl_admin;`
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

const selectAuthByPassword = async function (email, senha) {
    try {
        let sql = `SELECT id, email FROM tbl_admin 
                   WHERE email = '${email}' 
                   AND senha = '${senha}';`

        let result = await knexConex.raw(sql)

        if (Array.isArray(result) && result[0].length > 0) {
            return result[0]
        } else {
            return false
        }
    } catch (error) {
        console.log(error)
        return false
    }
}

const deleteAdmin = async function (id) {
    try {
        let sql = `DELETE FROM tbl_admin WHERE id = ${id};`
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
    insertAdmin,
    updateAdmin,
    selectByIdAdmin,
    selectAllAdmin,
    selectAuthByPassword,
    deleteAdmin
}