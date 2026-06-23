import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

const db = await open({
  filename: 'C:/SvelteTest/sveltekit-mysql-demo/sqllitedb.db',
  driver: sqlite3.Database
});

export { db };