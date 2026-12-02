import fs from 'fs';
import{body, validationResult}from 'express-validator';
const hotelRules=[
    body('title')
       .trim()
       .notEmpty().withMessage('tilte is required').bail()
       .isLength({min:3, max:150}).withMessage('Title must be between 3 and 150 characters'),
    body('description')
       .trim()
       .notEmpty().withMessage('Descriptiom is required').bail()
       .isLength({min:10}).withMessage('Description must be at least 10 characters'),
    body('latitude')
       .notEmpty().withMessage('Latitude is required').bail()
       .isFloat({ min: -90, max: 90 }).withMessage('Latitude must be a number between -90 and 90'),
    body('longitude')
       .notEmpty().withMessage('Longitude is required').bail()
       .isFloat({ min: -180, max: 180 }).withMessage('Longitude must be a number between -180 and 180'),
    body('price')
       .notEmpty().withMessage('Price is required').bail()
       .isFloat({ gt: 0 }).withMessage('Price must be a number greater than 0'),
];
const checkResult=(requireImage)=>(req, res, next)=>{
    const errors=validationResult(req)
        .array({onlyFirstError:true})
        .map((e)=>({field:e.path, message:e.msg}));
    if(requireImage && !req.file){
        errors.push({field:'image', message:'Image is required'});
    }
    if(errors.length>0){
        if(req.file){
            fs.unlink(req.file.path,()=>{});
        }
        return res.status(400).json({
            success:false,
            message:'Validation failed',
            errors,
        });
    }
    next();
};
export const validateHotel=(requireImage)=>[
    ...hotelRules,
    checkResult(requireImage),
];