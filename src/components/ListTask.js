import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Task from './Task';
import { filterTasks } from '../redux/actions/taskActions';

const ListTask= () => {
  const { tasks, filter } = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'done') return task.isDone;
    if (filter === 'notDone') return !task.isDone;
    return true;
  });
  return (
    <div>
        <div>
        <button onClick={() => dispatch(filterTasks('all'))}>Toutes</button>
        <button onClick={() => dispatch(filterTasks('done'))}>Faites</button>
        <button onClick={() => dispatch(filterTasks('notDone'))}>Non Faites</button>
      </div>
      {filteredTasks.map((task) => (
        <Task key={task.id} task={task} />
      ))}
      
    </div>
  )
}

export default ListTask
