import React, { useState } from 'react'
import * as axios from 'axios'

import { TodoAddListButtonCancel, ToDoFormForNewTask, TodoNewFormTask, ToDoNewFormTaskImg, ToDoNewFormTaskSpan, TodoAddTaskFormBlock, InputForm } from '../../Styles/StylesForTodo'
import { AddListButton } from '../../Styles/StylesForApp'

import addSvg from '../../../assets/img/add.svg'

const AddTaskForm = (props) => {
    const [visibleForm, setFormVisible] = useState(false)
    const [inputValue, setInputValue] = useState('')
    const [isLoading, setIsLoading] = useState('')

    const toggleFormVisible = () => {
        setFormVisible(!visibleForm)
        setInputValue('')
    }

    const addTask = () => {
        const obj = {
            "listId": props.list.id,
            "text": inputValue,
            "completed": false
        }
        setIsLoading(true)
        if (!inputValue) {
            setIsLoading(false)
            setFormVisible(false)
        }
        else {
            axios
                .post('http://localhost:5000/tasks', obj)
                .then((res) => {
                    props.onAddTask(props.list.id, res.data)
                    toggleFormVisible()
                })
                .catch(() => alert('Ошибка при добавлении задачи'))
                .finally(() => setIsLoading(false))
        }
    }

    return (
        <ToDoFormForNewTask>
            {!visibleForm ? <TodoNewFormTask onClick={toggleFormVisible}>
                <ToDoNewFormTaskImg src={addSvg} alt='Add icon' />
                <ToDoNewFormTaskSpan>Новая задача</ToDoNewFormTaskSpan>
            </TodoNewFormTask>
                :
                <TodoAddTaskFormBlock>
                    <InputForm value={inputValue} placeholder='Добавить задачу' type='text' onChange={e => setInputValue(e.target.value)} />
                    <AddListButton disabled={isLoading} onClick={addTask}>{isLoading ? 'Добавление...' : 'Добавить задачу'}</AddListButton>
                    <TodoAddListButtonCancel onClick={toggleFormVisible}>Отмена</TodoAddListButtonCancel>
                </TodoAddTaskFormBlock>}
        </ToDoFormForNewTask>
    )
}

export default AddTaskForm