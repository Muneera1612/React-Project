import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  fetchHotelsApi,
  fetchHotelApi,
  createHotelApi,
  updateHotelApi,
  deleteHotelApi,
} from '../../services/hotelApi';

export const PAGE_SIZE = 5;

export const fetchHotels = createAsyncThunk(
  'hotels/fetchHotels',
  async (params = {}, { rejectWithValue }) => {
    try {
      const { page = 1, ...filters } = params;
      return await fetchHotelsApi({
        ...filters,
        offset: (page - 1) * PAGE_SIZE,
        limit: PAGE_SIZE,
      });
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchHotel = createAsyncThunk(
  'hotels/fetchHotel',
  async (id, { rejectWithValue }) => {
    try {
      return await fetchHotelApi(id);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const createHotel = createAsyncThunk(
  'hotels/createHotel',
  async (values, { rejectWithValue }) => {
    try {
      return await createHotelApi(values);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateHotel = createAsyncThunk(
  'hotels/updateHotel',
  async ({ id, values }, { rejectWithValue }) => {
    try {
      return await updateHotelApi(id, values);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteHotel=createAsyncThunk(
  'hotels/deleteHotel',
  async(id,{rejectWithValue})=>{
    try{
      return await deleteHotelApi(id);
    }
    catch(error){
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  items: [],
  total: 0,
  loading: true,
  error: null,
  selected: null,
  detailError: null,
  saving: false,
};

const hotelSlice = createSlice({
  name: 'hotels',
  initialState,
  reducers: {
    clearSelected(state) {
      state.selected = null;
      state.detailError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHotels.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchHotels.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.data;
        state.total = action.payload.total;
      })
      .addCase(fetchHotels.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      .addCase(fetchHotel.pending, (state) => {
        state.selected = null;
        state.detailError = null;
      })
      .addCase(fetchHotel.fulfilled, (state, action) => {
        state.selected = action.payload;
      })
      .addCase(fetchHotel.rejected, (state, action) => {
        state.detailError = action.payload || action.error.message;
      })

      .addCase(createHotel.pending, (state) => {
        state.saving = true;
      })
      .addCase(createHotel.fulfilled, (state) => {
        state.saving = false;
      })
      .addCase(createHotel.rejected, (state) => {
        state.saving = false;
      })

      .addCase(updateHotel.pending, (state) => {
        state.saving = true;
      })
      .addCase(updateHotel.fulfilled, (state) => {
        state.saving = false;
      })
      .addCase(updateHotel.rejected, (state) => {
        state.saving = false;
      })
      .addCase(deleteHotel.pending,(state)=>{
        state.saving=true;
      })
      .addCase(deleteHotel.fulfilled,(state)=>{
        state.saving=false;
      })
      .addCase(deleteHotel.rejected,(state)=>{
        state.saving=false;
      });
  },
});

export const { clearSelected } = hotelSlice.actions;
export default hotelSlice.reducer;