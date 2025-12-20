import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import * as schema from './schema';

// Validate required environment variables
if (!process.env.DATABASE_URL) {
  throw new Error(
    'DATABASE_URL environment variable is not set. Please check your .env.local file.'
  );
}

// Neon PostgreSQL connection
const sql = neon(process.env.DATABASE_URL);

// Drizzle ORM instance
export const db = drizzle(sql, {
  schema,
  logger: process.env.NODE_ENV === 'development',
});

// Test database connection
export async function testConnection(): Promise<boolean> {
  try {
    await sql`SELECT 1`;
    return true;
  } catch (error) {
    console.error('Database connection failed:', error);
    return false;
  }
}
