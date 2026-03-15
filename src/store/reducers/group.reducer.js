import {
    GROUPS_LOADING,
    FETCH_GROUPS_SUCCESS,
    GROUPS_FAILED, 
    GROUP_LOGIN_SUCCESS,
    LOGOUT_GROUP
  } from '../actions/groups.actions'

  const initialState = {
    loading: false,
    data: [],
    error: null,
    currentGroup: null
  }

  const groupReducer = (state = initialState, action) => {
   

    switch(action.type) {
        case GROUPS_LOADING:
            return{
                ...state,
                loading: true
            }
        case FETCH_GROUPS_SUCCESS:
            return{
                ...state,
                loading: false,
                data: action.payload
            }
        case GROUPS_FAILED:
            return{
                ...state,
                loading: false,
                error: action.payload
            }
        case GROUP_LOGIN_SUCCESS:
                    return{
                        ...state,
                        loading: false,
                        currentGroup: action.payload
                    }
                    case LOGOUT_GROUP:
                        return{
                            ...initialState
                        }
        default:
            return state
    }
  }

  export default groupReducer