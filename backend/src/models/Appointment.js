const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Appointment = sequelize.define('Appointment', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      },
      onDelete: 'CASCADE'
    },
    appointmentType: {
      type: DataTypes.STRING,
      allowNull: false
    },
    scheduledDate: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    scheduledTime: {
      type: DataTypes.TIME,
      allowNull: false
    },
    duration: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 60,
      comment: 'Duration in minutes'
    },
    status: {
      type: DataTypes.ENUM('Scheduled', 'Rescheduled', 'Cancelled', 'Completed'),
      allowNull: false,
      defaultValue: 'Scheduled'
    },
    location: {
      type: DataTypes.STRING,
      allowNull: true
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    tableName: 'appointments',
    timestamps: true,
    indexes: [
      {
        fields: ['userId']
      },
      {
        fields: ['scheduledDate']
      },
      {
        fields: ['status']
      },
      {
        fields: ['scheduledDate', 'scheduledTime']
      }
    ]
  });

  return Appointment;
};