import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  monuments: [
    {
      id: 1,
      name: "Taj Mahal",
      location: "Agra",
      description: "An ivory-white marble mausoleum built by Shah Jahan.",
      image: "https://source.unsplash.com/800x600/?tajmahal"
    },
    {
      id: 2,
      name: "Qutub Minar",
      location: "Delhi",
      description: "UNESCO World Heritage Site and tallest brick minaret.",
      image: "https://source.unsplash.com/800x600/?qutubminar"
    },
  ],
};

const heritageSlice = createSlice({
  name: "heritage",
  initialState,
  reducers: {
    addMonument: (state, action) => {
      state.monuments.push(action.payload);
    },
  },
});

export const { addMonument } = heritageSlice.actions;
export default heritageSlice.reducer;