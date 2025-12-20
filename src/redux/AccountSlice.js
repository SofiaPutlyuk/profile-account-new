import { createSlice } from "@reduxjs/toolkit";
import { getUserRegister, postUserRegister } from "./thunk/ThunkRegister";
import { loginUser } from "./thunk/ThunkLogin";
const UserSlice = createSlice({
   name: "user",
   initialState: {
      user: JSON.parse(localStorage.getItem("user")) || null,
      error: null,
      isLoading: false,
      isLogged: JSON.parse(localStorage.getItem("isLogged")) || false
   },
   reducers: {
      logOut: (state) => {
         state.user = null
         state.isLogged = false
         console.log(state.isLogged)
         localStorage.setItem("user", JSON.stringify(state.user))
         localStorage.setItem("isLogged", JSON.stringify(state.isLogged))
      }
   },
   extraReducers: (builder) => {
      builder
         .addCase(getUserRegister.pending, (state) => {
            state.isLoading = true
            state.error = null
         })
         .addCase(getUserRegister.fulfilled, (state, action) => {
            state.user = action.payload
            state.isLoading = false
            state.error = null
            localStorage.setItem("user", state.user)
         })
         .addCase(getUserRegister.rejected, (state, action) => {
            state.error = action.payload
         })
         //postUserRegister
         .addCase(postUserRegister.fulfilled, (state, action) => {
            state.user = action.payload
            state.isLogged = true
            localStorage.setItem("user", JSON.stringify(state.user))
            localStorage.setItem("isLogged", JSON.stringify(state.isLogged))
         })
         .addCase(loginUser.fulfilled, (state, action) => {
            state.user = action.payload
            state.isLogged = true
            localStorage.setItem("user", JSON.stringify(state.user))
            localStorage.setItem("isLogged", JSON.stringify(state.isLogged))
         })
         .addCase(loginUser.rejected, (state, action) => {
            state.error = action.payload
            state.isLogged = false
         })
   }
})
export default UserSlice.reducer