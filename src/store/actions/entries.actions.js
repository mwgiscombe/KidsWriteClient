import axios from 'axios'
const API_URL= 'http://localhost:4002'

export const ENTRIES_LOADING = 'ENTRIES_LOADING'
export const FETCH_ENTRIES_SUCCESS = 'FETCH_ENTRIES_SUCCESS'
export const ENTRIES_FAILED = 'ENTRIES_FAILED'


export const setEntriesLoading = () =>({
    type: ENTRIES_LOADING
})

export const fetchEntriesSuccess = (entries) => ({
    type: FETCH_ENTRIES_SUCCESS,
    payload: entries
})

export const fetchEntriesFailed = (errorMessage) => ({
    type: ENTRIES_FAILED,
    payload: errorMessage
  })


export const fetchEntries = () =>{
    return async (dispatch) =>{
        try{
            dispatch(setEntriesLoading())
            const res = await axios.get(`${API_URL}/entries`)
            dispatch(fetchEntriesSuccess(res.data.data))

        }catch(error){
            dispatch(fetchEntriesFailed(error.message))
        }
    }
}

export const addEntry = (newEntry) => {
    return async (dispatch) => {
        try{
            dispatch(setEntriesLoading())
            await axios.post(`${API_URL}/entries`, newEntry)
            dispatch(fetchEntries())

        }catch(error){
            dispatch(fetchEntriesFailed(error.message))

        }
    }
}

export const updateEntry = (id, updates) => {
    return async (dispatch) => {
        try{
            dispatch(setEntriesLoading())
            await axios.patch(`${API_URL}/entries/${id}`, updates)
            dispatch(fetchEntries())

        }catch(error){
            dispatch(fetchEntriesFailed(error.message))

        }
    }
}

export const likeEntry = (id, user) => {
    return async (dispatch)=> {
        try{
            
            await axios.post(`${API_URL}/entries/${id}`, {userID: user._id})
            dispatch(fetchEntries())
        }catch(error){
            dispatch(fetchEntriesFailed(error.message))

        }
    }
}

export const loginSuccess = (user) =>({
    type: LOGIN_SUCCESS,
    payload: user
})

   
