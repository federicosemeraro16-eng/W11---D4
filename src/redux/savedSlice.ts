import { createSlice, type PayloadAction } from "@reduxjs/toolkit";


// tipizzo all'array dello stato

interface SavedState {content: string[]}

const initialState: SavedState = { content :[] }


const savedSlice = createSlice({
    name: 'saved',
    initialState,
    reducers:{
        addToSaved: (state, action: PayloadAction<string>) =>{
            if(!state.content.some((b) => b === action.payload))
                state.content.push(action.payload)
        },
        removeFromSaved: (state, action: PayloadAction<string>) =>{
            state.content = state.content.filter((title) => title !== action.payload)
        },
    },
})


export const { addToSaved, removeFromSaved} = savedSlice.actions
export default savedSlice.reducer