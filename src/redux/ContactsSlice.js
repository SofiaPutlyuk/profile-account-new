import { createSlice } from "@reduxjs/toolkit";
import { getContacts, postContacts } from "./thunk/ThunkContacts";
const contactsSlice = createSlice({
    name: "contacts",
    initialState: {
        isLoading: false,
        error: null,
        contacts:JSON.parse(localStorage.getItem("contacts"))|| []
    },
    extraReducers: (builder) => {
        builder
            .addCase(getContacts.pending, (state) => {
                state.isLoading = true
                state.error = null
            })
            .addCase(getContacts.fulfilled , (state , action) => {
                state.isLoading = false
                state.contacts = action.payload
                state.error = null
                localStorage.setItem("contacts" , JSON.stringify(state.contacts))
            })
            .addCase(getContacts.rejected , (state , action) => {
                state.error = action.payload
            })
            .addCase(postContacts.pending, (state) => {
                state.isLoading = true
            })
            .addCase(postContacts.fulfilled, (state, action) => {
                state.isLoading = false
                state.contacts.push(action.payload)
                state.error = null
                localStorage.setItem("contacts" , JSON.stringify(state.contacts))
            })
            .addCase(postContacts.rejected, (state, action) => {
                state.isLoading = false
                state.error = action.payload
            })
    }
})
export default contactsSlice.reducer