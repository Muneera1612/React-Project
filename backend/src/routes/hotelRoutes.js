import{Router}from 'express';
import { getHotels,
    getHotelById,
    createHotel,
    updateHotel,
    deleteHotel, } from '../controllers/hotelController.js';
import { uploadHotelImage } from '../middleware/upload.js';
import { validateHotel } from '../middleware/validateHotel.js';
const router=Router();
router.get('/',getHotels);
router.get('/:id',getHotelById);
router.post('/',uploadHotelImage,validateHotel(true),createHotel);
router.put('/:id',uploadHotelImage,validateHotel(false),updateHotel);
router.delete('/:id',deleteHotel);
export default router;