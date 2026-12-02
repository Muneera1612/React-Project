import pg from 'pg';
const{Pool}=pg;
const pool=new Pool({
    hodt:process.env.DB_HOST,
    port:Number(process.env.db_PORT),
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_NAME,
});
export default pool;