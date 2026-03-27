import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from "axios";

export const getproducts=createAsyncThunk("product/get",async()=>
{try {
    let result = await axios.get("http://localhost:5000/product/");
    return result;

} catch (error) {
    console.log(error)
}});

const initialState = {
  status: null,
  productlist:null,
}

export const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
  },

extraReducers:(builder)=>{
    builder
    .addCase(getproducts.pending,(state)=>{
        state.status="pending";
    })
    .addCase(getproducts.fulfilled,(state,action)=>{
        state.status="sucess";
        state.productlist=action.payload.data.product;
    })
    .addCase(getproducts.rejected,(state)=>{
        state.status="fail";
    });
}




})

// Action creators are generated for each case reducer function
export const {  } = productSlice.actions

export default productSlice.reducer
