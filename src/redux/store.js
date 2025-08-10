import { legacy_createStore } from "redux";
import reducer from "./store/Todo";

const store = legacy_createStore(reducer);

export default store;
