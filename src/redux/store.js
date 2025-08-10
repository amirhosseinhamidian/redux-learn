import reducer from "./store/Todo";
import { configureStore } from "@reduxjs/toolkit";

const store = configureStore({
  reducer,
});

export default store;
