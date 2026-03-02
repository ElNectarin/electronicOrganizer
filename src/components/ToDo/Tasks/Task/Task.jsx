import React from 'react'

import { TodoDivForTask, TodoDivForTaskImgs, TodoDivTaskCloseImg, TodoDivTaskForImg, TodoDivTaskPenImg, TodoTasksCheckSvg, TodoTasksDivCheckBox, TodoTasksDivContainer, TodoTasksInput, TodoTasksLabel, TodoTasksPoints } from '../../../Styles/StylesForTodo'

import checkSvg from '../../../../assets/img/check.svg'
import Pensvg from '../../../../assets/img/edit.svg'
import Removesvg from '../../../../assets/img/remove.svg'

const Task = (props) => {
    const id = props.task.id
    const text = props.task.text

    const onChangeCheckBox = e => {
        props.onCompleteTask(props.list.id, id, e.target.checked)
    }

    return (
        <TodoDivForTask>
            <TodoTasksDivContainer key={props.task.id}>
                <TodoTasksDivCheckBox>
                    <TodoTasksInput onChange={onChangeCheckBox} checked={props.task.completed} id={`task-${props.task.id}`} type="checkbox" />
                    <TodoTasksLabel htmlFor={`task-${props.task.id}`}><TodoTasksCheckSvg src={checkSvg} alt='checksvg' /></TodoTasksLabel>
                </TodoTasksDivCheckBox>
                <TodoTasksPoints>{props.task.text}</TodoTasksPoints>
                <TodoDivForTaskImgs>
                    <TodoDivTaskForImg onClick={() => props.onEditTask(props.list.id, { id, text })}>
                        <TodoDivTaskPenImg src={Pensvg} />
                    </TodoDivTaskForImg>
                    <TodoDivTaskForImg onClick={() => props.onRemoveTask(props.list.id, props.task.id)}>
                        <TodoDivTaskCloseImg src={Removesvg} />
                    </TodoDivTaskForImg>
                </TodoDivForTaskImgs>
            </TodoTasksDivContainer>
        </TodoDivForTask>
    )
}

export default Task