import sequelize from '../config/database';
import './models/index.js';

export const initializeDatabase = async (): Promise<void> => {
  try {
    await sequelize.authenticate();
    console.log('Database connected successfully');
  } catch (error) {
    console.error('Database connection failed');
    console.error(error);
    process.exit(1);
  }
};

export default sequelize;
