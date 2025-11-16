// models/user.js
'use strict';
module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    id: {
      type: DataTypes.STRING,
      primaryKey: true
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false
    },
    phone: {
       type: DataTypes.STRING,
       allowNull: true
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false
    },
    user_type: {
        type: DataTypes.ENUM('ADMIN', 'USER'),
        allowNull: false
    },
    created_at: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    updated_at: {
      type: DataTypes.BIGINT,
      allowNull: false
    }
  }, {
    tableName: 'user',
    timestamps: true // or false, depending on your needs
  });
  return User;
};
