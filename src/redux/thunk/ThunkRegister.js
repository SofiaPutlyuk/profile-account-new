import { createAsyncThunk } from "@reduxjs/toolkit";
export const getUserRegister = createAsyncThunk("user/getUserRegister", async (_, thunkApi) => {
    try {
        const response = await fetch("http://localhost:5000/api/user")
        const data = await response.json()
        return data
    } catch (error) {
        return thunkApi.rejectWithValue(error.message)
    }
})
export const postUserRegister = createAsyncThunk("user/postUserRegister", async ({ name, email, password }, thunkApi) => {
    try {
        const response = await fetch("http://localhost:5000/api/user", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, password })
        })
        const data = await response.json()
        return data;
    } catch (error) {
        return thunkApi.rejectWithValue(error.message)
    }
})