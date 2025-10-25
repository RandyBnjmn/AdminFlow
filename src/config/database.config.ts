import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';

/**
 * Database configuration for TypeORM
 * Uses environment variables for database connection
 */
export const getDatabaseConfig = (configService: ConfigService): TypeOrmModuleOptions => ({
  type: 'postgres',
  host: configService.get<string>('DB_HOST', 'localhost'),
  port: configService.get<number>('DB_PORT', 5432),
  username: configService.get<string>('DB_USERNAME', 'postgres'),
  password: configService.get<string>('DB_PASSWORD', 'postgres'),
  database: configService.get<string>('DB_DATABASE', 'adminflow_db'),
  entities: [__dirname + '/**/*.entity{.ts,.js}'],
  synchronize: configService.get<string>('NODE_ENV') === 'development', // Solo en desarrollo
  logging: configService.get<string>('NODE_ENV') === 'development',
  autoLoadEntities: true,
});
