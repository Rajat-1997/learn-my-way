'use strict';

module.exports = (sequelize, DataTypes) => {
  const Question = sequelize.define(
    'questions', 
  {
    id: {
      type: DataTypes.STRING,
      primaryKey: true,
    },
    content: {
      type: DataTypes.JSONB,
      allowNull: false,
    },
    type: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    answer: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    chapter_id: {
      type: DataTypes.STRING,
    },
    class_id: {
      type: DataTypes.STRING,
    },
    solution: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    topics: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      allowNull: true,
    },
    difficulty_level: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    explanation: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    resources: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    details: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    subject_ids: {
      type: DataTypes.ARRAY(DataTypes.STRING),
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
  }, 
  {
    freezeTableName: true,
    timestamps: false,
    hooks: {
      beforeCreate: (question, options) => {
        const now = Date.now();
        question.created_at = now;
        question.updated_at = now;
      },
      beforeUpdate: (question, options) => {
        question.updated_at = Date.now();
      },
      beforeBulkUpdate: function (instance, options) {
        instance.attributes.updated_at = Date.now();
        if (instance.fields && !instance.fields.includes('updated_at')) {
          instance.fields.push('updated_at');
        }
      },
      beforeBulkCreate: function (instances, options) {
        const now = Date.now();
        instances.forEach(instance => {
          instance.created_at = now;
          instance.updated_at = now;
        });
      }
    }
  }
);
  return Question;
};
