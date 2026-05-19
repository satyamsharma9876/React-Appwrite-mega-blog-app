import {configureStore} from '@reduxjs/toolkit'// Redux Toolkit से configureStore import किया,यह Redux store बनाने का modern तरीका है
import authReducer from './authSlice'

const store = configureStore({// redux store is created
    reducer: {
        auth: authReducer,
        //TODO: add more slices here for posts 
    }
});

export default store;

