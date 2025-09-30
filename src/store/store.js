import { createStore } from "redux";
import reducer from "./reducers";

// Create Redux Store and Use Redux Devtools Extension
let store = createStore(reducer,window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__());

export default store;