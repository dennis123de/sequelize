const { Sequelize } = require('sequelize');
const seqCon = new Sequelize('School', 'root', 'dennis', {
  host: 'localhost',
  dialect: "mysql"
});


module.exports = seqCon;