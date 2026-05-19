import { createSlice } from "@reduxjs/toolkit"// imported createSlice from @reduxjs/toolkit, iska kaam state banana, reducers banana, actions banana

const initialState = {
    status : false,  //user is logout
    userData : null  //there is no user data
}

// reducers k undr jo v fn hote h unke paas stae or actions ka access hota h, action se milta h payload

const authSlice = createSlice({//अब auth slice create हो रही है.
    name: "auth",   //Slice का नाम
    initialState,   //use the above defined default state
    reducers: {     // meaning state badalne vale functions, simply reducer is state update logic

        login: (state, action) => {// state => current state, action => new data
            state.status = true;   //user is loged in
            state.userData = action.payload.userData;// storing the user info
        },
        
        logout: (state) => {
            state.status = false;
            state.userData = null;
        }
    }
})

export const {login, logout} = authSlice.actions;// tumne reducers fn diye, redux ne uske correspnding action functions bana diye
export default authSlice.reducer;

