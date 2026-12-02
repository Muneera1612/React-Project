// A fake backend. Later we replace this file with real axios calls.

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const sampleDescription =
  'A comfortable stay with modern rooms, friendly staff and easy access to local attractions. Enjoy free Wi-Fi, a rooftop view and complimentary breakfast.';

const baseHotels = [
  { id: 1, title: 'Taj Lake Palace', price: 28450, latitude: 24.5764, longitude: 73.6803 },
  { id: 2, title: 'Marine Drive Residency', price: 9800, latitude: 18.9442, longitude: 72.8238 },
  { id: 3, title: 'Pink City Haveli', price: 6200, latitude: 26.9124, longitude: 75.7873 },
  { id: 4, title: 'Backwater Bliss Resort', price: 12500, latitude: 9.9312, longitude: 76.2673 },
  { id: 5, title: 'Himalayan View Lodge', price: 4800, latitude: 32.2432, longitude: 77.1892 },
  { id: 6, title: 'Goa Sunset Beach Hotel', price: 7600, latitude: 15.2993, longitude: 74.124 },
  { id: 7, title: 'Heritage Grand Delhi', price: 15400, latitude: 28.6139, longitude: 77.209 },
  { id: 8, title: 'Cubbon Park Suites', price: 8900, latitude: 12.9763, longitude: 77.5929 },
  { id: 9, title: 'Charminar Boutique Inn', price: 3900, latitude: 17.3616, longitude: 78.4747 },
  { id: 10, title: 'Ganges Riverside Stay', price: 3200, latitude: 25.3176, longitude: 82.9739 },
  { id: 11, title: 'Munnar Tea Estate Villa', price: 11200, latitude: 10.0889, longitude: 77.0595 },
  { id: 12, title: 'Udaipur Lakeview Inn', price: 7100, latitude: 24.5854, longitude: 73.7125 },
];

let hotels = baseHotels.map((h) => ({
  ...h,
  description: `${h.title}. ${sampleDescription}`,
  imageUrl: `https://picsum.photos/seed/hotel${h.id}/600/400`,
}));

export async function fetchHotelsApi({
  title = '',
  minPrice = '',
  maxPrice = '',
  offset = 0,
  limit = 5,
} = {}) {
  await delay(400);

  let result = [...hotels].sort((a, b) => b.id - a.id);

  if (title) {
    result = result.filter((h) =>
      h.title.toLowerCase().includes(title.toLowerCase())
    );
  }
  if (minPrice !== '') {
    result = result.filter((h) => h.price >= Number(minPrice));
  }
  if (maxPrice !== '') {
    result = result.filter((h) => h.price <= Number(maxPrice));
  }

  return {
    data: result.slice(offset, offset + limit),
    total: result.length,
  };
}
const fileToDataUrl =(file)=>
  new Promise((resolve, reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(reader.result);
    reader.onerror=()=>reject(new Error('Couldnot read the image file'));
    reader.readAsDataURL(file);
  });
  export async function fetchHotelApi(id){
    await delay(300);
    const hotel=hotels.find((h)=>h.id === Number(id));
    if(!hotel){
      throw new Error('Hotel not found');
    }
    return hotel;
  }
  export async function createHotelApi(values){
    await delay(500);
    const imageUrl=values.image ? await fileToDataUrl(values.image):'';
    const newHotel={
      id:hotels.reduce((maxId, h)=>Math.max(maxId, h.id), 0)+1, 
      title:values.title.trim(),
      description:values.description.trim(),
      latitude:Number(values.latitude),
      longitude:Number(values.longitude),
      price:Number(values.price),
      imageUrl,
    };
    hotels=[...hotels, newHotel];
    return newHotel;
  }
  export async function updateHotelApi(id, values){
    await delay(500);
    const index=hotels.findIndex((h)=>h.id === Number(id));
    if(index=== -1){
      throw new Error('Hotel not found');
    }
    const imageUrl=values.image ? await fileToDataUrl(values.image) : hotels[index].imageUrl;
    const updatedHotel={
      ...hotels[index],
      title:values.title.trim(),
      description:values.description.trim(),
      latitude:Number(values.latitude),
      longitude:Number(values.longitude),
      price:Number(values.price),
      imageUrl,
    };
    hotels=hotels.map((h)=>(h.id === updatedHotel.id ? updatedHotel :h));
    return updatedHotel;
  }
  export async function deleteHotelApi(id){
    await delay(500);
    const exists=hotels.some((h)=> h.id ===Number(id));
    if(!exists){
      throw new Error('Hotel not found');
    }
    hotels=hotels.filter((h)=>h.id !==Number(id));
    return{id:Number(id)};
  }