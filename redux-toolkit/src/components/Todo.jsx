import React from 'react';
import { useDispatch, useSelector } from "react-redux";
import { MdDeleteForever } from "react-icons/md"
import { addTask, deleteTask, fetchTask } from '../store';
import { useState } from 'react';
import "../App.css"


const Todo = () => {

  const [task, setTask] = useState("");

  //useSelector Hook
  const tasks = useSelector((state) => state.taskReducer.task);

  //useDispatch Hook
  const dispatch = useDispatch();

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (task === "")
      return;
    dispatch(addTask(task));
    setTask("");
    return;
  }

  const handleTaskDelete = (id) => {
    dispatch(deleteTask(id));
    return;
  }

  const handleFetchTasks = () => {
    dispatch(fetchTask());
  }

  return (
    <div className="container">
      <div className="todo-app">
        <h1>
          <i className="fa-regular fa-pen-to-square"></i>To-do List:
        </h1>
        <div className="row">
          <form onSubmit={handleFormSubmit}>
            <input
              type="text"
              id="input-box"
              placeholder="Add a new task"
              value={task}
              onChange={(event) => setTask(event.target.value)}
            />
            <button>Add Task</button>
          </form>
        </div>

        <button onClick={handleFetchTasks}>Fetch Tasks</button>

        <ul id="list-container">
          {
            tasks.map((currTask, index) => {
              return (
                <li>
                  <p>{index}:{currTask}</p>
                  <div>
                    <MdDeleteForever
                      className="icon-style"
                      onClick={() => handleTaskDelete(index)}
                    />
                  </div>
                </li>
              )
            })
          }
        </ul>
      </div>
    </div>
  );
};


export default Todo;