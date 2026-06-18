/***********************************************************************************************
 *  Objetivo: Implementação do JWT do projeto
 *  Data: 17/06/2026
 *  Autor: Brayan
 *  Versão: 1.0
 **********************************************************************************************/

const jwt = require('jsonwebtoken')

const SECRET = 'a1b2c3'
const EXPIRES = 3600

const createJWT = async function (payLoad) {
    const token = jwt.sign({ userID: payLoad }, SECRET, { expiresIn: EXPIRES })
    return token
}

const valideteJWT = async function (token) {
    try {
        jwt.verify(token, SECRET)
        return true
    } catch (error) {
        return false
    }
}

const verifyJWT = async function (request, response, next) {
    // Lê o token no header x-access-token
    const token = request.headers['x-access-token']

    if (!token) {
        return response.status(401).json({
            status: false,
            status_code: 401,
            message: 'Token JWT não informado no header x-access-token.'
        })
    }

    const valido = await valideteJWT(token.trim())

    if (valido) {
        next()
    } else {
        return response.status(401).json({
            status: false,
            status_code: 401,
            message: 'Token JWT inválido ou expirado.'
        })
    }
}

module.exports = {
    createJWT,
    valideteJWT,
    verifyJWT
}
