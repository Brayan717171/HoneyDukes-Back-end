const path = require('path'); //Adicionado para resolver o problema dos caminhos

module.exports = {
  development: {
    // Define o cliente como 'mysql2'
    client: 'mysql2',
    connection: {
      host: 'localhost',
      user: 'root', // Usuário padrão do XAMPP
      password: '', // Senha vazia padrão do XAMPP
      database: 'db_honey_dukes',
      port: 3306, // Porta padrão do MySQL
      
      // Opcional: Define charset (recomendado para UTF8)
      charset: 'utf8mb4'
    },
    
    // Configurações de Migração
    migrations: {
      tableName: 'knex_migrations', // Nome da tabela de migrações
      directory: path.join(__dirname, '..', '..', 'db', 'migrations') // 👈 Caminho corrigido dinamicamente
    },
    seeds: {
      directory: path.join(__dirname, '..', '..', 'db', 'seeds') // 👈 Caminho corrigido dinamicamente
    }
  },
  
  // Pode adicionar configurações para produção, testes, etc.
};