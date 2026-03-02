import styled from 'styled-components'
import Badge from '../Badge/Badge'


export const TodoAddListButton = styled.button`
background: #4dd599;
border-radius: 4px;
color: #fff;
border: 0;
padding: 10px 20px;
cursor: pointer;
font-size:14px;
margin-top: 15px;

&:hover {
    background: #4dd560;
}
&:active {
    background: #52802c;
}

&.AddDirect {
    width: 100%;
    margin-top: 10px;
}
&:disabled {
    background: #d8d8d8;
}
`

export const TodoAddListButtonCancel = styled(TodoAddListButton) `
color: #444444;
background: #f4f6f8;
margin-left: 10px;
&:hover {
    background: #b5b7b9;
}

&:active {
    background: #a0a2a3;
}
`

export const AddLiTodoReduxForm = styled(Badge)`
&.badge {
    width:20px;
}
`

export const DivForBadge = styled.div`
&.colorss {
    margin-top:10px;
    display: flex;
    justify-content: space-between;
    .badge {
        width: 15px;
        height: 15px;
        cursor: pointer;
        border: 2px solid transparent;
        
        &.active {
            border: 2px solid #525252;
        }
    }
}
`

export const TodoDivForBadgeI = styled.div`
`

export const InputForm = styled.input`
    background: #ffffff;
    border: 1px solid #efefef;
    box-sizing: border-box;
    border-radius: 4px;
    padding: 8px 12px;
    width: 100%;
    font-size: 14px;
    &:focus {
        border-color: #dbdbdb;
    }
    margin-top: 5px;
`

export const ImgRemove = styled.img`
opacity: 0;

&:hover  {
    opacity: 0.8;
}
`

export const DivForAppItems = styled.div`
flex: 1;
padding: 60px;
overflow: auto;
background: #fff;
`

export const TodoTasks = styled.div`
:not(:last-of-type) {
    margin-bottom: 40px;
}

a{
    text-decoration: none;
}

input:checked + label {
    background-color: #4dd599;
    border-color: #4dd599;
    img {
        opacity: 1;
        color: #fff;
    }

}

input:checked + p {
    text-decoration: line-through;
}
`

export const H2Tasks = styled.h2`
font-family: Montserrat;
font-weight: bold;
font-size: 32px;
line-height: 39px;
padding-bottom: 20px;

&:hover img {
    opacity: 0.2;
}
`

export const TodoEditSvg = styled.img`
opacity: 0;
cursor: pointer;
margin-left: 15px;

&&:hover {
    opacity: 0.8;
}
`

export const TodoTasksItems = styled.div`
margin-top: 30px;
`
export const TodoTasksInput = styled.input`
`

export const TodoTasksDivCheckBox = styled.div`

:hover {
    label {
        background-color: #f2f2f2;
        border-color: #f2f2f2;
    }
}

input {
    display: none;
}
`



export const TodoTasksLabel = styled.label`
display: flex;
align-items:center;
margin-bottom: 15px;
justify-content:center;
border: 2px solid #e8e8e8;
border-radius: 30px;
width: 20px;
height: 20px;
cursor: pointer;
transition: border-color 0.15s ease-in-out, background-color 0.15s ease-in-out;

`
export const TodoTasksCheckSvg = styled.img`
    opacity: 0;
    position: relative;
    

:hover {
    opacity: 1;
}
`

export const TodoTasksPoints = styled.p `
margin-left: 15px;
font-size: 16px;
width: 100%;
`





export const TodoTasksDivContainer = styled.div `
display: flex;
align-items: stretch;
margin-bottom: 15px;
`

export const H2ForEmptyTasks = styled.h2 `
font-family: Montserrat;
font-weight: bold;
font-size:22px;
color: #c9d1d3;
position: absolute;
left: 50%;
top: 50%;
`

export const ToDoFormForNewTask = styled.div `
margin-top: 20px;
`

export const TodoNewFormTask = styled.div `
display: flex;
align-items: center;
cursor: pointer;
opacity: 0.4;

    :hover {
        opacity: 0.8;
    }
`

export const ToDoNewFormTaskImg = styled.img `
width: 16px;
height: 16px;
margin-left: 4px;

`
export const ToDoNewFormTaskSpan = styled.span `
font-size: 16px;
margin-left: 19px;
`

export const TodoAddTaskFormBlock = styled.div `
`

export const TodoDivForTask = styled.div `
`
export const TodoDivForTaskImgs = styled.div `
display: flex;
opacity: 0.3;
transition: opacity 0.15s ease-in-out;
:hover {
    opacity: 1;
}

padding-top: 10px;
`

export const TodoDivTaskForImg = styled.div `
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: 60px;
    margin-left: 5px;
    cursor: pointer;
    &&:hover {
        background-color: #b5b5b5;
    }
`

export const TodoDivTaskPenImg = styled.img `
`
export const TodoDivTaskCloseImg = styled.img `

`