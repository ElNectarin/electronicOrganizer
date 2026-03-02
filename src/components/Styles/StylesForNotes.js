import styled from "styled-components";
import { PhoneBookInfosDivContainer } from "./StylesForPhoneBook";
import { H2Tasks, TodoAddListButton, TodoAddListButtonCancel, TodoAddTaskFormBlock, TodoDivForTask, TodoDivForTaskImgs, TodoDivTaskCloseImg, TodoDivTaskPenImg, TodoEditSvg, ToDoFormForNewTask, TodoNewFormTask, ToDoNewFormTaskImg, ToDoNewFormTaskSpan, TodoTasks, TodoTasksItems, TodoDivTaskForImg, H2ForEmptyTasks } from "./StylesForTodo";

export const NotesMainDiv = styled(TodoTasks) `
`
export const NotesItemsDiv = styled(TodoTasksItems) `
`
export const H2Notes = styled(H2Tasks) `
`
export const H2ForEmptyNotes = styled(H2ForEmptyTasks) `
left:50%;
`
export const NotesEditSvg = styled(TodoEditSvg) `
`
export const FormForNewNote = styled(ToDoFormForNewTask) `
`
export const NewFormNote = styled(TodoNewFormTask) `
`
export const NewFormNoteImg = styled(ToDoNewFormTaskImg) `
`
export const NewFormNoteSpan = styled(ToDoNewFormTaskSpan) `
`
export const AddNoteFormBlock = styled(TodoAddTaskFormBlock) `
`
export const AddNoteButton = styled(TodoAddListButton) `
`
export const AddNoteButtonCancel = styled(TodoAddListButtonCancel) `
`
export const DivForNote = styled(TodoDivForTask) `
`
export const NotesDivContainer = styled(PhoneBookInfosDivContainer) `
`
export const NoteTextArea = styled.textarea `
font-size: 16px;
border: 1px solid #e8e8e8;
width: 100%;
padding-top: 20px;
background-color: #e8e8e8;
padding-left: 10px;
border-radius: 10px;
padding-right: 10px;
:focus {
    height: 200px;
}
`
export const DivForNoteImgs = styled(TodoDivForTaskImgs) `
`
export const NoteDivPenImg = styled(TodoDivTaskPenImg) `

`
export const NoteDivCloseImg = styled(TodoDivTaskCloseImg) `
`
export const DivForNoteImgCheck = styled(TodoDivTaskForImg) `
&&:hover {
    background-color: #27b916;
}
`
export const DivForNoteImgClose = styled(TodoDivTaskForImg) `
&&:hover {
    background-color: #ca1414;
}
`
export const TextareaForm = styled(NoteTextArea)`

`