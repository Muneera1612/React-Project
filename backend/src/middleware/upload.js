import fs from 'fs';
import path from 'path';
import multer from 'multer';
import { UPLOAD_DIR } from '../config/paths.js';
fs.mkdirSync(UPLOAD_DIR,{recursive:true});
const ALLOWED_TYPES=['image/jpeg','image/png', 'image/webp'];
const MAX_SIZE=2*1024*1024;
const storage=multer.diskStorage({
    destination:(req, file, cb)=>{
        cb(null,UPLOAD_DIR);
    },
    filename:(req, file, cb)=>{
        const ext=path.extname(file.originalname).toLowerCase();
        const uniqueName=`${Date.now()}-${Math.round(Math.random()*1e9)}${ext}`;
        cb(null,uniqueName);
    },
});
const fileFilter=(req, file, cb)=>{
    if(ALLOWED_TYPES.includes(file.mimetype)){
        cb(null, true);
    }
    else{
        const error=new Error('Only JPG, PNG or WEBP images are allowed');
        error.code='INVALID_FILE_TYPE';
        cb(error);
    }
};
const upload=multer({
    storage, fileFilter, limits:{fileSize:MAX_SIZE},
});
export const uploadHotelImage=(req, res, next)=>{
    upload.single('image')(req, res,(error)=>{
        if(!error){
            return next();
        }
        if(error.code === 'LIMIT_FILE_SIZE'){
            return res.status(400).json({
                success:false,
                message:'Validation failed',
                errors:[{field:'image', message:'Image must be smaller than 2 MB'}],
            });
        }
        if(error.code === 'INVALID_FILE_TYPE'){
            return res.status(400).json({
                success:false,
                message:'Validation failed',
                errors:[{field:'image', message:error.message}],
            });
        }
        next(error);
    });
};