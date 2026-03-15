import {
    USERS_LOADING,
    FETCH_USERS_SUCCESS,
    USERS_FAILED,
    LOGIN_SUCCESS,
    LOGOUT_USER,
    FETCH_USER_SUCCESS

  } from '../actions/users.actions'

  const initialState = {
    
    loading: false,
    data: [],
    error: null,
    currentUser: null
  }

  const userReducer = (state = initialState, action) => {
   

    switch(action.type) {
        case USERS_LOADING:
            return{
                ...state,
                loading: true
            }
        case FETCH_USERS_SUCCESS:
            return{
                ...state,
                loading: false,
                data: action.payload
            }
        case USERS_FAILED:
            return{
                ...state,
                loading: false,
                error: action.payload
            }
        case LOGIN_SUCCESS:
            return{
                ...state,
                loading: false,
                currentUser: action.payload
            }
            case LOGOUT_USER:
                return{
                    ...initialState,
                    currentUser: null,
    profileUser: null
                }
            case FETCH_USER_SUCCESS:
                return {
                      ...state,
                      profileUser: action.payload,
                      loading: false
                    };
        default:
            return state
    }
  }

  export default userReducer