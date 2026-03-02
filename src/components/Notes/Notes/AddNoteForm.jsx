import React, { useState } from 'react'
import * as axios from 'axios'

import { AddNoteButton, AddNoteButtonCancel, AddNoteFormBlock, FormForNewNote, NewFormNote, NewFormNoteImg, NewFormNoteSpan, TextareaForm } from '../../Styles/StylesForNotes'

import addSvg from '../../../assets/img/add.svg'

const AddNoteForm = (props) => {
    const [visibleForm, setFormVisible] = useState(false)
    const [inputValue, setInputValue] = useState('')
    const [isLoading, setIsLoading] = useState('')

    const toggleFormVisible = () => {
        setFormVisible(!visibleForm)
        setInputValue('')
    }

    const addNote = () => {
        const obj = {
            "noteListId": props.noteList.id,
            "textnote": inputValue,
        }
        setIsLoading(true)
        if (!inputValue) {
            setIsLoading(false)
            setFormVisible(false)
        }
        else {
            axios
                .post('http://localhost:5000/notes', obj)
                .then((res) => {
                    props.onAddNote(props.noteList.id, res.data)
                    toggleFormVisible()
                })
                .catch(() => alert('Ошибка при добавлении заметки'))
                .finally(() => setIsLoading(false))
        }
    }

    return (
        <FormForNewNote>
            {!visibleForm ? <NewFormNote onClick={toggleFormVisible}>
                <NewFormNoteImg src={addSvg} alt='Add icon' />
                <NewFormNoteSpan>Новая заметка</NewFormNoteSpan>
            </NewFormNote>
                :
                <AddNoteFormBlock>
                    <TextareaForm value={inputValue} placeholder='Добавить заметку' type='text' onChange={e => setInputValue(e.target.value)} />
                    <AddNoteButton disabled={isLoading} onClick={addNote}>{isLoading ? 'Добавление...' : 'Добавить заметку'}</AddNoteButton>
                    <AddNoteButtonCancel onClick={toggleFormVisible}>Отмена</AddNoteButtonCancel>
                </AddNoteFormBlock>}
        </FormForNewNote>
    )
}

export default AddNoteForm