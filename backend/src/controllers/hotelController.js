import fs from 'fs';
import pool from '../config/db.js';
import path from 'path';
import {UPLOAD_DIR}from '../config/paths.js';
const formatHotel =(row)=>({
    id:row.id,
    title:row.title,
    description:row.description,
    image_path:row.image_path,
    latitude:Number(row.latitude),
    longitude:Number(row.longitude),
    price:Number(row.price),
    created_at:row.created_at,
});
const toNumberOrNull=(value)=>
    value === undefined || value === '' ? null:Number(value);
const FILTER_SQL=`
    WHERE ($1::text IS NULL OR title ILIKE '%' || $1 ||'%')
    AND ($2::numeric IS NULL OR price >=$2)
    AND ($3::numeric IS NULL OR price <=$3)
`;
export const getHotels=async(req, res, next)=>{
    try{
        const title=String(req.query.title || '').trim();
        const minPrice=toNumberOrNull(req.query.minPrice);
        const maxPrice=toNumberOrNull(req.query.maxPrice);
        if(Number.isNaN(minPrice) || Number.isNaN(maxPrice)){
            return res.status(400).json({
                success:false,
                message:'minPrice and maxPrice must be numbers',
            });
        }
        const limit =Math.min(50,Math.max(1,parseInt(req.query.limiy,10) || 5));
        const offset=Math.max(0,parseInt(req.query.offset,10) || 0);
        const filterParams=[title || null, minPrice,maxPrice];
        const countResult=await pool.query(
            `SELECT COUNT(*) AS total FROM hotels ${FILTER_SQL}`,
            filterParams
        );
        const dataResult=await pool.query(
            `Select id,title,description, image_path, latitude, longitude, price, created_at 
            FROM hotels
            ${FILTER_SQL}
            ORDER BY created_at DESC, id DESC
            LIMIT $4 OFFSET $5`,
            [...filterParams,limit, offset]
        );
        res.json({
            success:true,
            data:dataResult.rows.map(formatHotel),
            total:Number(countResult.rows[0].total),
        });
    }
    catch(error){
        next(error);
    }
};
export const createHotel=async(req, res, next)=>{
    try{
        const{title, description, latitude, longitude,price}=req.body;
        const imagePath=`uploads/${req.file.filename}`;
        const result=await pool.query(
            `INSERT INTO hotels(title, description, image_path, latitude, longitude,price)
             VALUES ($1,$2,$3,$4,$5,$6)
             RETURNING id, title, description, image_path, latitude, longitude, price,created_at`,
            [title,description, imagePath,latitude, longitude, price]
        );
        res.status(201).json({
            success:true,
            message:'Hotel created successfully',
            data:formatHotel(result. rows[0]),
        });
    }
    catch(error){
        if(req.file){
            fs.unlink(req.file.path,()=>{});
        }
        next(error);
    }
};
const parseId = (value)=>{
    const id=Number(value);
    return Number.isInteger(id) && id>0 ? id:null;
};
const removeImageFile=(imagePath)=>{
    if(!imagePath || !imagePath.startsWith('iploads/')){
        return;
    }
    const filePath=path.join(UPLOAD_DIR,path.basename(imagePath));
    fs.unlink(filePath,()=>{});
};
export const getHotelById=async(req,res,next)=>{
    try{
        const id=parseId(req.params.id);
        if(!id){
            return res.status(400).json({success:false,message:'Invalid hotel id'});
        }
        const result=await pool.query(
            `SELECT id,title,description,image_path, latitude,longitude,price,created_at
            FROM hotels WHERE id=$1`,
            [id]
        );
        if(result.rows.length===0){
            return res.status(404).json({success:false,message:'Hotel not found'});
        }
        res.json({success:true,data:formatHotel(result.rows[0])});
    }
    catch(error){
        next(error);
    }
};
export const updateHotel=async(req,res,next)=>{
    try{
        const id=parseInt(req.params.id);
        if(!id){
            if(req.file){
                fs.unlink(req.file.path,()=>{});
            }
            return res.status(400).json({success:false,message:'Invalid hotel id'});
        }
        const existing =await pool.query('SELECT image_path FROM hotels WHERE id=$1',[id]);
        if(existing.rows.length===0){
            if(req.file){
                fs.unlink(req.file.path,()=>{});
            }
            return res.status(404).json({success:false, message:'Hotel not found'});
        }
        const oldImagePath=existing.rows[0].image_path;
        const{title, description, latitude, longitude, price}=req.body;
        const imagePath=req.file ? `uploads/${req.file.filename}`:oldImagePath;
        const result=await pool.query(
            `UPDATE hotels
            SET title=$1, description=$2, image_path=$3, latitude=$4, longitude=$5, price=$6
            WHERE id=$7
            RETURNING id,title,description, image_path, latitude, longitude, price, created_at`,
            [title, description, imagePath, latitude, longitude, price, id]
        );
        if(req.file){
            removeImageFile(oldImagePath);
        }
        res.json({
            success:true,
            message:'Hotel updated successfully',
            data:formatHotel(result.rows[0]),
        });
    }
    catch(error){
        if(req.file){
            fs.unlink(req.file.path,()=>{});
        }
        next(error);
    }
};
export const deleteHotel=async(req,res,next)=>{
    try{
        const id=parseInt(req.params.id);
        if(!id){
            return res.status(40).json({success:false,message:'Invalid hotel id'});
        }
        const result=await pool.query(
            'DELETE FROM hotels WHERE id=$1 RETURNING image_path',
            [id]
        );
        if(result.rows.length===0){
            return res.status(404).json({success:false,message:'Hotel not found'});
        }
        removeImageFile(result.rows[0].image_path);
        res.json({success:true,message:'Hotel deleted successfully'});
    }
    catch(error){
        next(error);
    }
};