import { db } from './src/lib/db.js';

const test = async () => {
  try {
    const [rows] = await db.query('SELECT 1 + 1 AS result');
    console.log('Test result:', rows[0].result);
    process.exit();
  } catch (err) {
    console.error('Connection error:', err);
    process.exit(1);
  }
};

test();