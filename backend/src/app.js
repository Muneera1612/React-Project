import express from 'express';
import cors from 'cors';
import hotelRoutes from './routes/hotelRoutes.js';
import { UPLOAD_DIR } from './config/paths.js';


const app=express();
app.use(cors({
    origin:process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(','):true,
})
);
app.use(express.json());
app.use('/uploads',express.static(UPLOAD_DIR));
app.get('/api/health',(req,res)=>{
    res.json({success:true,message:'API is running'});
});
app.use('/api/hotels',hotelRoutes);
app.use((err,req,res,next)=>{
    console.error(err);
    res.status(500).json({success:false,message:'Internal server error'});
});
export default app;