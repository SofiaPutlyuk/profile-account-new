import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./AccountSlice"
import contactsReducer from "./ContactsSlice"
const store = configureStore({
    reducer:{
        user:userReducer,
        contacts:contactsReducer
    }
})
export default store