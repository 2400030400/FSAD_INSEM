import { configureStore } from "@reduxjs/toolkit";
import heritageReducer from "../features/heritageSlice";

const store = configureStore({
  reducer: {
    heritage: heritageReducer,
  },
});

export default store;