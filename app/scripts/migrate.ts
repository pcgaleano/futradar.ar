/**
 * Migration runner: executes scripts/migrations/*.sql in order.
 * Usage: npm run migrate
 */
import mysql from 'mysql2/promise';
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';

async function main() {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'MysQ8#fL29!xT',
    multipleStatements: true,
  });

  // Drop and recreate to ensure idempotent runs
  const dbName = process.env.DB_NAME || 'futradar';
  console.log(`Dropping and recreating database '${dbName}'...`);
  await conn.query(`DROP DATABASE IF EXISTS \`${dbName}\``);


  const migrationsDir = join(process.cwd(), 'scripts', 'migrations');
  const files = readdirSync(migrationsDir)
    .filter((f) => f.endsWith('.sql'))
    .sort();

  console.log(`Running ${files.length} migration(s)...`);

  for (const file of files) {
    const sql = readFileSync(join(migrationsDir, file), 'utf-8');
    console.log(`  → ${file}`);
    await conn.query(sql);
  }

  await conn.end();
  console.log('Migrations complete.');
}

main().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});
