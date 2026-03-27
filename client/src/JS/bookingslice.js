import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const getbooking = createAsyncThunk("booking/get", async () => {
  try {
    let result = await axios.get("http://localhost:5000/booking/");
    return result;
  } catch (error) {
    console.log(error);
  }
});
export const addbooking = createAsyncThunk("booking/add", async (newbooking) => {
  try {
    let result = await axios.post("http://localhost:5000/booking/add", newbooking);
    return result;
  } catch (error) {
    console.log(error);
  }
});
export const deletebooking = createAsyncThunk("booking/delete", async (id) => {
  try {
    let result = await axios.delete(`http://localhost:5000/booking/${id}`);
    return result;
  } catch (error) {
    console.log(error);
  }
});

export const editbooking = createAsyncThunk(
  "booking/edit",
  async ({ id, edited }) => {
    try {
      let result = await axios.put(`http://localhost:5000/booking/${id}`, edited);
      return result;
    } catch (error) {
      console.log(error);
    }
  }
);

const initialState = {
  bookinglist: null,
  status: null,
};

export const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getbooking.pending, (state) => {
        state.status = "pending";
      })
      .addCase(getbooking.fulfilled, (state, action) => {
        state.status = "success";
        state.bookinglist = action.payload.data.booking;
      })
      .addCase(getbooking.rejected, (state) => {
        state.status = "fail";
      })
      .addCase(addbooking.pending, (state) => {
        state.status = "pending";
      })
      .addCase(addbooking.fulfilled, (state, action) => {
        state.status = "success";
      })
      .addCase(addbooking.rejected, (state) => {
        state.status = "fail";
      })
      .addCase(deletebooking.pending, (state) => {
        state.status = "pending";
      })
      .addCase(deletebooking.fulfilled, (state, action) => {
        state.status = "success";
      })
      .addCase(deletebooking.rejected, (state) => {
        state.status = "fail";
      })
      .addCase(editbooking.pending, (state) => {
        state.status = "pending";
      })
      .addCase(editbooking.fulfilled, (state, action) => {
        state.status = "success";
      })
      .addCase(editbooking.rejected, (state) => {
        state.status = "fail";
      });
  },
});

// Action creators are generated for each case reducer function

export default bookingSlice.reducer;