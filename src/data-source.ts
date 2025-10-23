
import { DataSource } from 'typeorm';
import { User } from './users/user.entity';
import { Report } from './reports/reports.entity';

// Determine environment (default to development)
const env = process.env.NODE_ENV || 'development';

// Set DB config based on environment
let database = '';
switch (env) {
  case 'production':
    database = 'prod-db.sqlite';
    break;
  case 'testing':
    database = 'test-db.sqlite';
    break;
  case 'development':
  default:
    database = 'db.sqlite';
    break;
}

const AppDataSource = new DataSource({
  type: 'sqlite',
  database,               // dynamic DB file based on environment
  synchronize: false,     // migrations are used instead
  logging: true,
  entities: [User, Report, 'src/**/*.entity.{ts,js}', 'dist/**/*.entity.{ts,js}'],
  migrations: ['src/migration/**/*.{ts,js}', 'dist/migration/**/*.{ts,js}'],
});

export default AppDataSource;


