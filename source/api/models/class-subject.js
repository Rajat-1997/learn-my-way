'use strict';
module.exports = (sequelize, DataTypes) => {
  const ClassSubject = sequelize.define('ClassSubject', {
    id: {
      type: DataTypes.STRING,
      primaryKey: true,
    },
    class_id: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    subject_id: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    created_at: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    updated_at: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
  }, {
    tableName: 'class_subjects_mapping',
    timestamps: true,
  });
  return ClassSubject;
};