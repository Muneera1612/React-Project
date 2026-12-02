import 'dotenv/config';
import app from './src/app.js';
import pool from './src/config/db.js';
const PORT=process.env.PORT || 5000;
const startServer=async()=>{
    try{
        const result=await pool.query('SELECT NOW() AS now');
        console.log('PostgreSQL connected at', result.rows[0].now);
        app.listen(PORT,()=>{
            console.log(`Server running on http://localhost:${PORT}`);
        });
    }
    catch(error){
        console.log(`DAtabase connecction failed:`,error.message);
    }
};
startServer();