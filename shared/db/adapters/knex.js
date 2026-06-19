const path = require('path')

module.exports = {
  development: {
    // ⚠️ ALTERAÇÃO: Define o cliente como 'mysql2'
    client: 'mysql2',
    connection: {
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      port: process.env.DB_PORT,
     
      // Opcional: Define charset (recomendado para UTF8)
      charset: 'utf8mb4'
    },
    
    // Configurações de Migração
    migrations: {
      tableName: 'knex_migrations', // Nome da tabela de migrações
      directory: path.join(__dirname, 'shared', 'db', 'migrations')
    },
    seeds: {
      directory: path.join(__dirname, 'shared', 'db', 'seeds')
    }
  },
  
  // Pode adicionar configurações para produção, testes, etc.
};
