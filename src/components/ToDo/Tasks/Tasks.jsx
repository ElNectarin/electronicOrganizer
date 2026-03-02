import React from 'react'
import * as axios from "axios";
import { Link } from 'react-router-dom';

import AddTaskForm from './AddTaskForm';
import Task from './Task/Task';

import { H2ForEmptyTasks, H2Tasks, TodoEditSvg, TodoTasks, TodoTasksItems } from '../../Styles/StylesForTodo'

import editSvg from '../../../assets/img/edit.svg'

const Tasks = (props) => {

    const EditTitle = () => {
        const newTitle = window.prompt('Название списка', props.list.name)
        if (newTitle) {
            props.onEditTitle(props.list.id, newTitle)
            axios.patch('http://localhost:5000/lists/' + props.list.id, {
                name: newTitle
            }).catch(() => {
                alert('Ошибка изменения названия')
            })
        }
    }

    return (
        <TodoTasks>
            <Link to={`/todo/lists/${props.list.id}`}><H2Tasks style={{ color: props.list.color.hex }}>
                {props.list.name}
                <TodoEditSvg onClick={EditTitle} src={editSvg} alt='edivSvg' />
            </H2Tasks></Link>
            <TodoTasksItems>
                {!props.withoutEmpty && props.list.tasks && !props.list.tasks.length && <H2ForEmptyTasks>Задачи отсутствуют</H2ForEmptyTasks>}
                {props.list.tasks && props.list.tasks.map(task => (
                    <Task key={task.id} task={task} list={props.list} onEditTask={props.onEditTask} onRemoveTask={props.onRemoveTask} onCompleteTask={props.onCompleteTask} />
                ))}
                <AddTaskForm key={props.list.id} list={props.list} onAddTask={props.onAddTask} />
            </TodoTasksItems>
        </TodoTasks>
    )
}

export default Tasks