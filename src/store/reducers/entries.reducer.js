import {
    ENTRIES_LOADING,
    FETCH_ENTRIES_SUCCESS,
    ENTRIES_FAILED,
   
  } from '../actions/entries.actions'

  const initialState = {
    
    loading: false,
    data: [],
    error: null,
   
  }

  const entriesReducer = (state = initialState, action) => {
   

    switch(action.type) {
        case ENTRIES_LOADING:
            return{
                ...state,
                loading: true
            }
        case FETCH_ENTRIES_SUCCESS:
            return{
                ...state,
                loading: false,
                data: action.payload
            }
        case ENTRIES_FAILED:
            return{
                ...state,
                loading: false,
                error: action.payload
            }
         default:
            return state
    }
  }

  export default entriesReducer