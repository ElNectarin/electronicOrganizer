import styled from 'styled-components'
import { H2ForEmptyTasks, H2Tasks, TodoAddListButtonCancel, TodoAddTaskFormBlock, TodoDivForTask, TodoDivForTaskImgs, TodoDivTaskCloseImg, TodoDivTaskForImg, TodoDivTaskPenImg, TodoEditSvg, ToDoFormForNewTask, TodoNewFormTask, ToDoNewFormTaskImg, ToDoNewFormTaskSpan, TodoTasks, TodoTasksDivContainer, TodoTasksItems } from './StylesForTodo'

import {AddListForm, AddListButton} from './StylesForApp'

export const PhoneBookAddContactForm = styled(AddListForm) `
height: 195px;
`
export const PhoneBookDivForInputFormNumber = styled.div `
margin-top: 5px;
`
export const PhoneBooksContactInfos = styled(TodoTasks) `
`
export const H2PersonNumber = styled(H2Tasks) `
border-bottom: 1px solid #f2f2f2;
font-size: 28px;
`
export const PhoneBookFormForNewInfo = styled(ToDoFormForNewTask) `
`
export const PhoneBookNewFormInfo = styled(TodoNewFormTask)`
`
export const PhoneBookTaskFormBlock = styled(TodoAddTaskFormBlock) `
`
export const PhoneBookDivForInfo = styled(TodoDivForTask) `
`
export const PhoneBookInfosDivContainer = styled(TodoTasksDivContainer) `
display: flex;
flex-wrap: wrap;
`
export const DivForInput = styled.div `
width: 100%;
display: flex;
`
export const H2PersonName = styled(H2Tasks) `
`
export const DivPersonItems = styled(TodoTasksItems) `
`
export const H2ForEmptyPersonInfo = styled(H2ForEmptyTasks) `
top: 55%;
left: 45%;
`
export const PersonEditSvg = styled(TodoEditSvg) `
`
export const PointOfPerson = styled.input `
margin-left: 15px;
font-size: 16px;
border: 0;
width: 100%;
padding-top: 20px;
`
export const DivForPersonInfoImgs = styled(TodoDivForTaskImgs) `
`
export const DivForPersonInfoImg = styled(TodoDivTaskForImg) `
`
export const PhoneBookPenImg = styled(TodoDivTaskPenImg) `
`
export const PhoneBookCloseImg = styled(TodoDivTaskCloseImg) `
`
export const PhoneBookAddInfoButton = styled(AddListButton) `
`
export const PhoneBookCancelInfoButton = styled(TodoAddListButtonCancel) `
`
export const PhoneBookNewFormImg = styled(ToDoNewFormTaskImg) `
`
export const PhoneBookNewFormSpan = styled(ToDoNewFormTaskSpan) `
`
export const PointError = styled.p `
padding-top: 5px;
padding-left: 5px;
color: red;
`

////////// SEARCH ///////////

export const SearchDiv = styled.div `
`

export const DivForMainSearch = styled.div `
padding: 10px 12px;

input {
    background-color: #f4f6f8;
}
`
export const ButtonSearch = styled.button `
margin-bottom: 10px;
width: 70px;
border: 0;
cursor: pointer;
background-color: #f4f6f8;
font-size: 14px;
transition: border-color 0.15s ease-in-out, background-color 0.15s ease-in-out;
`
export const DivForButtonSearch = styled.div `
display: flex;
background-color: #f4f6f8;
opacity: 0.5;
margin-bottom: 10px;

:hover {
    opacity: 1;
}
`
export const ImgSearch = styled.img `
width: 14px;
height: 18px;
`
export const InputSearch = styled.input `
padding-left: 5px;
width: 100%;
height: 30px;
margin-bottom: 15px;
border: 0;
border-radius: 10px;

:focus {
    background-color: #fff;
}
`

export const SearchLi = styled.li `
:not(:last-of-type) {
    border-bottom: 1px solid #f2f2f2; 
}
margin-bottom: 4px;
padding: 5px;
cursor: pointer;
`
export const SearchUl = styled.ul `
height: auto;
background-color: #fff;
border-radius: 25px;
`

export const SpanSearchName = styled.span `
padding-left: 15px;
font-size: 16px;
`
export const SpanSearchNumber = styled.span `
font-size: 12px;
padding-left: 15px;
`
export const SpanResultsSearch = styled.span `
font-size: 14px;
`
export const DivSpanResultsSearch = styled.div `
padding-bottom: 5px;
width: 100%;
`