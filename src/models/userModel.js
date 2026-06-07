require("dotenv").config()
const { Sequelize, DataTypes } = require('sequelize');
const seqCon = require("../../config/db")

const User = seqCon.define(
  'User',
  {
     user_id: {
       type : DataTypes.STRING  ,
       primaryKey:true     
    },
    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    lastName: {
      type: DataTypes.STRING,
      // allowNull defaults to true
    },
    address:{   
        type:DataTypes.STRING,
        allowNull:false
    },
    phone_number:{
        type:DataTypes.STRING,
        allowNull:false,
        unique:true
    },
    date_of_birth:{
        type:DataTypes.DATE,
        allowNull:false
    },
    nationality:{
        type:DataTypes.STRING,
        allowNull:false
    },
    gender:{
        type:DataTypes.ENUM('male','female'),
        allowNull:false
    },
    email:{
        type:DataTypes.STRING,
        allowNull:false,
        unique:true
    },
     isDisabled:{
        type:DataTypes.BOOLEAN
     }
    
  }
);

// `sequelize.define` also returns the model
console.log(User === seqCon.models.User); // true

module.exports = User
