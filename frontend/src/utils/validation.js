export const MAX_IMAGE_MB = 2;
export const ALLOWED_IMAGE_TYPES =['image/jpeg', 'image/png','imaage/webp'];
export function validateHotel(values, {requireImage}){
    const errors={}
    const title=values.title.trim();
    const description =values.description.trim();
    if(!title){
        errors.title='Title is required';
    }
    else if(title.length < 3){
        errors.title= 'Title must be aat least 3 characters';
    }
    else if(title.length>150){
        errors.length='Title must be at most 150 characters';
    }

    if(!description){
        errors.description='Description is required';
    }
    else if(description.length<10){
        errors.description='Description must be at ;east 10 characters';
    }

    const latitude=Number(values.latitude);
    if(values.latitude === ''){
        errors.latitude='Latitude is required';
    }
    else if(Number.isNaN(latitude) || latitude < -90|| latitude>90){
        errors.latitude='Latitude must be between -90 and 90';
    }

    const longitude=Number(values.longitude);
    if(values.longitude === ''){
        errors.longitude='Longitude is required';
    }
    else if(Number.isNaN(longitude) || longitude<-180 ||longitude>180){
        errors.longitude='Longitude must be between -180 and 180';
    }

    const price =Number(values.price);
    if(values.price === ''){
        errors.price='Price is required';
    }
    else if(Number.isNaN(price) || price<=0){
        errors.price='Price must be a number greater than 0';
    }

    const file=values.image;
    if(file){
        if(!ALLOWED_IMAGE_TYPES.includes(file.type)){
            errors.image='Only JPG, PNG or WEBP images are allowed';
        }
        else if(file.size>MAX_IMAGE_MB * 1024*1024){
            errors.image='Image must be smaller than ${MAX_IMAGE_MB}MB';
        }
    }
    else if(requireImage){
        errors.image='Please upload a hotel image';
    }
    return errors;
}