import pkg from "pg";
const { Pool } = pkg;

export const pool = new Pool({
  connectionString: process.env.NEON_DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
  max: 10, 
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000, 
});

pool.on('connect', () => {
  console.log('🚀 Neon Bulut Veritabanına başarıyla bağlanıldı!');
});

pool.on('error', (err) => {
  console.error('❌ Veritabanı hatası:', err.message);
});