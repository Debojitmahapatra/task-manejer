const sequelize = require('../config/db');
const User = require('./User');
const Task = require('./Task');

// Associations
User.hasMany(Task, {
  foreignKey: 'user_id',
  as: 'tasks',
  onDelete: 'CASCADE',
});

Task.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'user',
});

// Sync function to initialize DB
const syncDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected successfully.');
    // In production, use migrations instead of sync
    await sequelize.sync({ alter: true });
    console.log('Database synchronized.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
};

module.exports = {
  sequelize,
  User,
  Task,
  syncDB,
};
