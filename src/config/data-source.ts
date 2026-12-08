import 'dotenv/config';
import { DataSource } from 'typeorm';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = dirname(fileURLToPath(import.meta.url));

const AppDataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT ?? 5432),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD ?? '',
    database: process.env.DB_DATABASE,

    entities: [
        join(currentDir, '..', '**', '*.entity{.ts,.js}'),
    ],

    migrations: [
        join(currentDir, '..', 'migrations', '*{.ts,.js}'),
    ],

    synchronize: false,
});

export default AppDataSource;