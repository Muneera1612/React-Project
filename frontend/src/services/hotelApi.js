import axios from 'axios';
const API_URL=import.meta.env.VITE_API_URL || 'http://localhost:5000';
const api=axios.create({baseURL:`${API_URL}/api/hotels`});
const toImageUrl=(imagePath)=>
    imagePath.startsWith('http')?imagePath:`${API_URL}/${imagePath}`;
const mapHotel=(hotel)=>({
    id:hotel.id,
    title:hotel.title,
    description:hotel.description,
    imageUrl:toImageUrl(hotel.image_path),
    latitude:Number(hotel.latitude),
    longitude:Number(hotel.longitude),
    price:Number(hotel.price),
});
const getErrorMessage=(error)=>{
    const data=error.response?.data;
    return(
        data?.errors?.[0]?.message || 
        data?.message || 
        'Cannot reach the server. Please try again.'
    );
};
const buildFormData=(values)=>{
    const formData=new FormData();
    formData.append('title',values.title);
    formData.append('description',values.description);
    formData.append('latitude',values.latitude);
    formData.append('longitude',values.longitude);
    formData.append('price',values.price);
    if(values.image){
        formData.append('image',values.image);
    }
    return formData;
};
export const fetchHotelsApi=async({title,minPrice, maxPrice,offset,limit})=>{
    try{
        const params={offset,limit};
        if(title){params.title=title;}
        if(minPrice !== '' && minPrice!== null){params.minPrice=minPrice;}
        if(maxPrice!=='' && maxPrice!==null){params.maxPrice=maxPrice;}   
        const response=await api.get('/',{params});
        return{
            data:response.data.data.map(mapHotel),
            total:response.data.total,
        };
    }
    catch(error){
        throw new Error(getErrorMessage(error));
    }
};
export const fetchHotelApi=async(id)=>{
    try{
        const response=await api.get(`/${id}`);
        return mapHotel(response.data.data);
    }
    catch(error){
        throw new Error(getErrorMessage(error));
    }
};
export const createHotelApi=async(values)=>{
    try{
        const response=await api.post('/',buildFormData(values));
        return mapHotel(response.data.data);
    }
    catch(error){
        throw new Error(getErrorMessage(error));
    }
};
export const updateHotelApi=async (id,values)=>{
    try{
        const response=await api.put(`/${id}`,buildFormData(values));
        return mapHotel(response.data.data);
    }
    catch(error){
        throw new Error(getErrorMessage(error));
    }
};
export const deleteHotelApi=async(id)=>{
    try{
        await api.delete(`${id}`);
        return id;
    }
    catch(error){
        throw new Error(getErrorMessage(error));
    }
};