import React from 'react'

const initialState = {
  tasks: [],
  filter: 'all', // 'all', 'done', 'notDone'
};

const taskReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'ADD_TASK':
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
      };
    case 'TOGGLE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id ? { ...task, isDone: !task.isDone } : task
        ),
      };
    case 'EDIT_TASK':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? { ...task, description: action.payload.description }
            : task
        ),
      };
    case 'FILTER_TASKS':
      return {
        ...state,
        filter: action.payload.filter,
      };
    default:
      return state;
  }
};


export default taskReducer
