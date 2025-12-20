import { createAsyncThunk } from "@reduxjs/toolkit";
export const getContacts = createAsyncThunk("contacts/getContacts" , async(_ , thunkApi) => {
    try{
        const response = await fetch("http://localhost:5001/api/user/contacts")
        const data = response.json()
        return data;
    } catch(error){
        return thunkApi.rejectWithValue(error.message)
    }
})
export const postContacts = createAsyncThunk("contacts/postContacts", async ({ name, number }, thunkApi) => {
    try {
        const response = await fetch("http://localhost:5001/api/user/contacts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, number })
        })
        const data = await response.json()
        return data;
    } catch (error) {
        return thunkApi.rejectWithValue(error.message)
    }

})