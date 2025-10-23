const {Sequelize} = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
	dialect:'sqlite',
    storage: path.join(__dirname, '..', 'bd.db'),
	logging: false
   });
//Conding Jarrrr
module.exports = sequelize;