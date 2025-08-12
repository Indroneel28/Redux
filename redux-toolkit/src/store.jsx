// import { createStore, applyMiddleware } from 'redux'
// createStore is deprecated
// import {thunk} from 'redux-thunk'
// import { composeWithDevTools } from '@redux-devtools/extension';
import { configureStore, createSlice } from "@reduxjs/toolkit";

const initialState = {
  task: [],
};

//Define action types
const ADD_TASK = "task/add";
const DELETE_TASK = "task/delete";
const FETCH_TASK = "task/fetch";

//? RTK Slice
const taskReducer = createSlice({
  name: "task",
  initialState,
  reducers: {
    addTask(state, action) {},
    deleteTask(state, action) {},
  },
});

console.log(taskReducer);

//Action Creators
const {addTask, deleteTask}= taskReducer.actions;

//!(NEW STYLE)
export const store = configureStore({
  reducer: {
    taskReducer,
  },
});

//Step 3:- Log in the initial state
console.log("Initial state: ", store.getState());


//Redux Thunk Middleware
export const fetchTask = () => {
  return async (dispatch) => {
    try {
      const res = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=3"
      );
      const task = await res.json();
      task.map((currTask) => {
        dispatch({
          type: FETCH_TASK,
          payload: currTask.title,
        });
      });
    } catch (error) {
      console.log(error);
    }
  };
};

//Step 5:- Dispatch an action to add a task
store.dispatch({ type: ADD_TASK, payload: "Neel is a pro" });
console.log("Updated state: ", store.getState());

store.dispatch(addTask("Satya is also a pro")); //Calling action creator
console.log("Updated state: ", store.getState());

store.dispatch({ type: DELETE_TASK, payload: 1 });
console.log("Deleted state: ", store.getState());

store.dispatch(deleteTask(0)); //Calling action creator
console.log("Deleted state: ", store.getState());

store.dispatch(addTask("Anirban da is a pro")); //Calling action creator
store.dispatch(addTask("Rishabh Pant* is also a pro")); //Calling action creator
store.dispatch(addTask("Andre Russell is also a pro")); //Calling action creator
