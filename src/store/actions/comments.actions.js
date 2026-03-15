import axios from 'axios'
const API_URL= 'http://localhost:4002'

export const COMMENTS_LOADING = 'COMMENTS_LOADING'
export const FETCH_COMMENTS_SUCCESS = 'FETCH_COMMENTS_SUCCESS'
export const COMMENTS_FAILED = 'COMMENTS_FAILED'


export const setCommentsLoading = () =>({
    type: COMMENTS_LOADING
})

export const fetchCommentsSuccess = (comments) => ({
    type: FETCH_COMMENTS_SUCCESS,
    payload: comments
})

export const fetchCommentsFailed = (errorMessage) => ({
    type: COMMENTS_FAILED,
    payload: errorMessage
  })


export const fetchComments = () =>{
    return async (dispatch) =>{
        try{
            dispatch(setCommentsLoading())
            const res = await axios.get(`${API_URL}/comments`)
            dispatch(fetchCommentsSuccess(res.data.data))

        }catch(error){
            dispatch(fetchCommentsFailed(error.message))
        }
    }
}

export const addComment = (id, content, authorId) => {
    return async (dispatch) => {
      try {
        const res = await axios.post(`${API_URL}/comments/${id}`, {
          content,
          authorId
        });
        return res.data.data; // populated comment with author.profileImg
      } catch (error) {
        dispatch(fetchCommentsFailed(error.message));
      }
    }
  }
export const updateComment = (id, updates) => {
    return async (dispatch) => {
        try{
            dispatch(setCommentsLoading())
            await axios.patch(`${API_URL}/comments/${id}`, updates)
            dispatch(updateCommentSuccess(data.comment))

        }catch(error){
            dispatch(fetchCommentsFailed(error.message))

        }
    }
}

export const likeComment = (id, user) => {
    return async (dispatch)=> {
        try{
            
            await axios.post(`${API_URL}/comments/${id}/like`, {userID: user._id})
            dispatch(fetchComments())
        }catch(error){
            dispatch(fetchCommentsFailed(error.message))

        }
    }
}

   
