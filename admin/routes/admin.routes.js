const express = require('express')
const router = express.Router()
const bodyParser = require('body-parser')
const bodyParserJSON = bodyParser.json()
const adminController = require('../controller/admin/controller_admin.js')
const { verifyJWT } = require('../middleware/middlewareJWT.js')

// ── Rotas PÚBLICAS (sem JWT) ──────────────────────────────────────────────────

// Login — gera o token, não exige um
router.post('/login', bodyParserJSON, async function (request, response) {
    let dados = request.body
    let contentType = request.headers['content-type']
    let result = await adminController.autenticarAdmin(dados, contentType)

    response.status(result.status_code)
    response.json(result)
})

// ── Rotas PROTEGIDAS (exigem JWT válido no header Authorization) ──────────────

// Cadastrar novo admin
router.post('/', verifyJWT, bodyParserJSON, async function (request, response) {
    let dados = request.body
    let contentType = request.headers['content-type']
    let result = await adminController.inserirNovoAdmin(dados, contentType)

    response.status(result.status_code)
    response.json(result)
})

// Buscar admin por ID
router.get('/:id', verifyJWT, async function (request, response) {
    let id = request.params.id
    let result = await adminController.buscarAdmin(id)

    response.status(result.status_code)
    response.json(result)
})

// Atualizar admin por ID
router.put('/:id', verifyJWT, bodyParserJSON, async function (request, response) {
    let contentType = request.headers['content-type']
    let id = request.params.id
    let admin = request.body

    let result = await adminController.atualizarAdmin(admin, id, contentType)

    response.status(result.status_code)
    response.json(result)
})

// Listar todos os admins
router.get('/', verifyJWT, async function (request, response) {
    let result = await adminController.listarAdmins()

    response.status(result.status_code)
    response.json(result)
})

// Excluir admin por ID
router.delete('/:id', verifyJWT, async function (request, response) {
    let id = request.params.id
    let result = await adminController.excluirAdmin(id)

    response.status(result.status_code)
    response.json(result)
})

module.exports = router