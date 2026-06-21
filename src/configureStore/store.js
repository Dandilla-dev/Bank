
import {accountReducer} from "../reducer/accountReducer.js";
import {applyMiddleware, createStore} from "redux";
import {loggerEnhancer} from "../middleware/loggerEnchancer.js";
import {thunkEnhancer} from "../middleware/thunkEnhancer.js";

const initialState = {
    balance: 0,
    quote: "Winter is coming..."
}
export const store = createStore(accountReducer, initialState,
    applyMiddleware(thunkEnhancer,loggerEnhancer));
