import axios from 'axios'
const API_URL= 'http://localhost:4002'

export const GROUPS_LOADING = 'GROUPS_LOADING'
export const FETCH_GROUPS_SUCCESS = 'FETCH_GROUPS_SUCCESS'
export const GROUPS_FAILED = 'GROUPS_FAILED'
export const GROUP_LOGIN_SUCCESS = 'GROUP_LOGIN_SUCCESS'
export const LOGOUT_GROUP = 'LOGOUT_GROUP'

export const setGroupsLoading = () =>({
    type: GROUPS_LOADING
})

export const fetchGroupsSuccess = (groups) => ({
    type: FETCH_GROUPS_SUCCESS,
    payload: groups
})

export const fetchGroupsFailed = (errorMessage) => ({
    type: GROUPS_FAILED,
    payload: errorMessage
  })


export const fetchGroups = () =>{
    return async (dispatch) =>{
        try{
            dispatch(setGroupsLoading())
            const res = await axios.get(`${API_URL}/groups`)
            dispatch(fetchGroupsSuccess(res.data.data))

        }catch(error){
            dispatch(fetchGroupsFailed(error.message))
        }
    }
}

export const addGroup = (formData) => {
    return async (dispatch) => {
        try{
            dispatch(setGroupsLoading())
            await axios.post(`${API_URL}/groups`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
              })
            dispatch(fetchGroups())

        }catch(error){
            dispatch(fetchGroupsFailed(error.message))

        }
    }
}

export const groupLoginSuccess= (group) => ({
    type: GROUP_LOGIN_SUCCESS,
    payload: group
})

export const loginGroup = (group) => {
   
    return async (dispatch) => {
        try{
            dispatch(setGroupsLoading())
           const {data}= await axios.post(`${API_URL}/groups/login`, group, {withCredentials: true})
           console.log(data)
            dispatch(groupLoginSuccess(data.group))

        }catch(error){
            dispatch(fetchGroupsFailed(error.message))

        }
    }
}

export const logoutGroup = () =>{
    return async (dispatch) =>{
        try{
            await axios.post(`${API_URL}/groups/logout`, {}, {withCredentials: true})
            dispatch({type: LOGOUT_GROUP})
        }catch(error){
            dispatch(fetchGroupsFailed(error.message))
        }
    }
  
}

export const fetchCurrentGroup = () => {
    return async (dispatch) => {
        try {
            dispatch(setGroupsLoading())
            const { data } = await axios.get(`${API_URL}/groups/current-group`, { withCredentials: true })
            dispatch(groupLoginSuccess(data.group))
        } catch(error) {
            // not logged in, do nothing
        }
    }
}

export const updateGroup = (id, updates) => {
    return async (dispatch) => {
        try {
            dispatch(setGroupsLoading())
            const { data } = await axios.patch(`${API_URL}/groups/${id}`, updates, { withCredentials: true })
            dispatch(fetchGroupsSuccess(data.group))
            return data.group
        } catch(error) {
            dispatch(fetchGroupsFailed(error.message))
        }
    }

}