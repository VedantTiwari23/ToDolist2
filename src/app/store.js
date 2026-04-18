import {configureStore} from '@reduxjs/toolkit';
// todoSLice = whole slice object
// Store needs → reducer only
// The name (todoReducer) is your choice and hamlog todoSlice se reducers export kr rhe hai

import todoReducer from '../features/todo/todoSlice';

//configurestore ek object leeta hai 
export const store=configureStore({
    reducer:todoReducer,
    
});
