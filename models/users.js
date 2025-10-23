const {DataTypes} = require('sequelize');
const  sequelize =  require('../config/conexion.js');

const User = sequelize.define('config',{
	id:{type:DataTypes.INTEGER,primaryKey:true,autoIncrement:true},
	usuarNombreCompleto:{type:DataTypes.STRING,allowNull:false},
	correo:{type:DataTypes.STRING,unique:true,allowNull:false},
	password:{type:DataTypes.STRING,allowNull:false},
	
},{
	timestamps:true,
	freezeTableName:true
});

module.exports = User;