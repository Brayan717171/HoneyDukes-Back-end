const path = require('path')
const fs = require('fs')
const readlineSync = require('readline-sync')

const args = process.argv.slice(2)

const OVERRIDE_FLAG = ['-o', '--override']

const ENV_PATH = path.join(__dirname, '..', '.env')
const ENV_TEMPLATE_PATH = path.join(__dirname, '..', '.env.template')
const CONFIRM_OVERRIDE_MSG = 'There is a fulfilled env file already, would you like to override it?'

const writeEnvFile = () => {
    console.log('Writing env file...')
    fs.writeFileSync(ENV_PATH, envTemplateContent, 'utf-8')
    console.log('Env file set!')
    console.log('Check .env file on root repo.')
}

const askOverride = () => {
    const answer = 
        args.find((arg) => OVERRIDE_FLAG.includes(arg))
        || readlineSync.keyInYN(CONFIRM_OVERRIDE_MSG)

    if (!answer) console.log('Skipping env file set...')
    else console.log('Overriding .env file...')

    return answer
}

let hasContentOnEnv = false
try {
    hasContentOnEnv = !!String(fs.readFileSync(ENV_PATH))
} catch { /** Ignore error */ }
const envTemplateContent = String(fs.readFileSync(ENV_TEMPLATE_PATH))


if (!hasContentOnEnv || askOverride()) writeEnvFile()

process.exit(0)
