/* criando a conexão com o banco de dados  sequelize*/
const { Sequelize } = require('sequelize');
const sequelize = new Sequelize('database', 'username', 'password', {
  host: 'localhost', 
  dialect: 'sqlite', // ou 'postgres', 'sqlite', 'mariadb', 'mssql'
storage: './db/app1.db' // necessário para SQLite 
});

//exportando a conexão para ser usada em outros arquivos
module.exports = sequelize;