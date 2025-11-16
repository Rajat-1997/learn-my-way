'use strict';
module.exports = (sequelize, DataTypes) => {
  const Chapter = sequelize.define('Chapter', {
    id: {
      type: DataTypes.STRING,
      primaryKey: true,
    },
    chapter_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    subject_id: {
      type: DataTypes.STRING,
    },
    class_id: {
      type: DataTypes.STRING,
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
    tableName: 'chapters',
    timestamps: true,
  });
  return Chapter;
};
