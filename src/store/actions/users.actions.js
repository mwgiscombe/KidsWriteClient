import axios from 'axios'
const API_URL= 'http://localhost:4002'

export const USERS_LOADING = 'USERS_LOADING'
export const FETCH_USERS_SUCCESS = 'FETCH_USERS_SUCCESS'
export const USERS_FAILED = 'USERS_FAILED'
export const LOGIN_SUCCESS = 'LOGIN_SUCCESS'
export const LOGOUT_USER = 'LOGOUT_USER'
export const FETCH_USER_SUCCESS = 'FETCH_USER_SUCCESS'

export const setUsersLoading = () =>({
    type: USERS_LOADING
})

export const fetchUsersSuccess = (users) => ({
    type: FETCH_USERS_SUCCESS,
    payload: users
})

export const fetchUsersFailed = (errorMessage) => ({
    type: USERS_FAILED,
    payload: errorMessage
  })


export const fetchUsers = () =>{
    return async (dispatch) =>{
        try{
            dispatch(setUsersLoading())
            const res = await axios.get(`${API_URL}/users`)
            dispatch(fetchUsersSuccess(res.data.data))

        }catch(error){
            dispatch(fetchUsersFailed(error.message))
        }
    }
}

export const addUser = (newUser) => {
    return async (dispatch) => {
        try{
            dispatch(setUsersLoading())
            await axios.post(`${API_URL}/users`, newUser, {withCredentials: true})
            dispatch(fetchUsers())

        }catch(error){
            dispatch(fetchUsersFailed(error.message))

        }
    }
}
export const loginSuccess = (user) =>({
    type: LOGIN_SUCCESS,
    payload: user
})

export const loginUser = (user) => {
   
    return async (dispatch) => {
        try{
            dispatch(setUsersLoading())
           const {data}= await axios.post(`${API_URL}/users/login`, user)
           console.log(data)
            dispatch(loginSuccess(data.user))
            return data.user

        }catch(error){
            dispatch(fetchUsersFailed(error.message))

        }
    }
}

export const logoutUser = (user) =>{
    type: LOGOUT_USER
}

export const fetchCurrentUser = () => {
    return async (dispatch) => {
        try {
            dispatch(setUsersLoading())
            const { data } = await axios.get(`${API_URL}/users/current`, { withCredentials: true })
            dispatch(loginSuccess(data.user))
            return data.user
        } catch(error) {
            // not logged in, do nothing
        }
    }
}

export const fetchUser = (id) => {
    return async (dispatch) => {
        try {
            dispatch(setUsersLoading())
            const { data } = await axios.get(`${API_URL}/users/${id}`, { withCredentials: true })
            dispatch(fetchUserSuccess(data.user))
            return data.user
        } catch(error) {
            dispatch(fetchUsersFailed(error.message))
        }
    }
}

export const fetchUserSuccess = (user) =>({
    type: FETCH_USER_SUCCESS,
    payload: user
})

export const updateUser = (id, updates) => {
    return async (dispatch) => {
        try {
            dispatch(setUsersLoading())
            const { data } = await axios.patch(`${API_URL}/users/${id}`, updates, { withCredentials: true })
            dispatch(fetchUserSuccess(data.user))
            return data.user
        } catch(error) {
            dispatch(fetchUsersFailed(error.message))
        }
    }

}

export const updateGroupUser = (id, updates) => {
    return async (dispatch) => {
        try {
            dispatch(setUsersLoading())
            const { data } = await axios.patch(`${API_URL}/users/${id}/editMember`, updates, { withCredentials: true })
            dispatch(fetchUserSuccess(data.user))
            return data.user
        } catch(error) {
            dispatch(fetchUsersFailed(error.message))
        }
    }

}

export const deleteUser= (id) =>{
    return async (dispatch) => {
        try {
            dispatch(setUsersLoading())
            const { data } = await axios.delete(`${API_URL}/users/${id}`, { withCredentials: true })
            dispatch(fetchUsers())  
            return data.user
        } catch(error) {
            dispatch(fetchUsersFailed(error.message))
        }
    }
}