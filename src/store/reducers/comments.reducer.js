import {
    COMMENTS_LOADING,
    FETCH_COMMENTS_SUCCESS,
    COMMENTS_FAILED,
   
  } from '../actions/comments.actions'

  const initialState = {
    
    loading: false,
    data: [],
    error: null,
   
  }

  const commentsReducer = (state = initialState, action) => {
   

    switch(action.type) {
        case COMMENTS_LOADING:
            return{
                ...state,
                loading: true
            }
        case FETCH_COMMENTS_SUCCESS:
            return{
                ...state,
                loading: false,
                data: action.payload
            }
        case COMMENTS_FAILED:
            return{
                ...state,
                loading: false,
                error: action.payload
            }
         default:
            return state
    }
  }

  export default commentsReducer