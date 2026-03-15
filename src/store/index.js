import { createStore, combineReducers, applyMiddleware } from 'redux'
import { thunk } from 'redux-thunk'
import userReducer from './reducers/users.reducer.js'
import groupReducer from './reducers/group.reducer.js'
import entriesReducer from './reducers/entries.reducer.js'

const rootReducer = combineReducers({
  user: userReducer,
  group: groupReducer,
  entries: entriesReducer
})

const store = createStore(
  rootReducer,
  window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
    ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__(applyMiddleware(thunk))
    : applyMiddleware(thunk)
)

export default store