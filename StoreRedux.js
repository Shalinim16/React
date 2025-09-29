// StoreRedux.js
import ReduceRedux, { initialState } from "./Reducer/ReduceRedux";
import createStore  from "redux";

// Create Redux store
export const Store = createStore(ReduceRedux, initialState);
