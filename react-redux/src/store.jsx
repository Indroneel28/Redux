import { createStore, applyMiddleware } from 'redux'
//createStore is deprecated
import {thunk} from 'redux-thunk'
import { composeWithDevTools } from '@redux-devtools/extension';

const initialState = {
    task: [],
};

//Define action types
const ADD_TASK = "task/add";
const DELETE_TASK = "task/delete";
const FETCH_TASK = "task/fetch";


//Step 1:- Create a simple reducer function.
//controls how state updates based on actions
const taskReducer = (state = initialState, action) => {
    switch (action.type) {
        case ADD_TASK:
            return {
                ...state,
                task: [...state.task, action.payload],
            }
        case DELETE_TASK:
            const updatedTask = state.task.filter((currTask, index) => {
                return index !== action.payload;
            })
            return {
                ...state,
                task: updatedTask,
            }
        case FETCH_TASK:
            return {
                ...state,
                task: [...state.task, action.payload],
            }

        default:
            return state; // Return unchanged state for unknown actions
    }
}

//Step 2:- Create the redux store using the reducer
export const store = createStore(
    taskReducer,
    composeWithDevTools(applyMiddleware(thunk))
);
console.log(store);

//Step 3:- Log in the initial state 
console.log("Initial state: ", store.getState());

//Step 4:- Create action creators
export const addTask = (data) => {
    return { type: ADD_TASK, payload: data }
}
export const deleteTask = (id) => {
    return { type: DELETE_TASK, payload: id }
}

//Redux Thunk Middleware
export const fetchTask = () => {
    return async (dispatch) => {
        try {
            const res = await fetch(
                "https://jsonplaceholder.typicode.com/todos?_limit=3"
            );
            const task = await res.json();
            task.map((currTask)=>{
                dispatch({
                    type: FETCH_TASK,
                    payload: currTask.title
                })
            });
        }
        catch (error) {
            console.log(error);
        }
    }
}

//Step 5:- Dispatch an action to add a task
store.dispatch({ type: ADD_TASK, payload: "Neel is a pro" })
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