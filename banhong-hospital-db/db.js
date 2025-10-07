const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',      
  host: 'localhost',
  database: 'banhong_hospital_db', 
  password: '1246',
  port: 5432,
});

module.exports = pool;