import React from 'react'
import { Link } from 'react-router-dom';
import * as axios from "axios";

import AddNoteForm from './AddNoteForm';
import Note from './Note/Note';

import { H2ForEmptyNotes, H2Notes, NotesEditSvg, NotesItemsDiv, NotesMainDiv } from '../../Styles/StylesForNotes';

import editSvg from '../../../assets/img/edit.svg'

const Notes = (props) => {

    const EditNoteListTitle = () => {
        const newTitle = window.prompt('Название списка заметок', props.noteList.textNoteList)
        if (newTitle) {
            props.onEditNoteListTitle(props.noteList.id, newTitle)
            axios.patch('http://localhost:5000/noteLists/' + props.noteList.id, {
                textNoteList: newTitle
            })
                .catch(() => {
                    alert('Ошибка изменения названия списка заметок')
                })
        }
    }

    return (
        <NotesMainDiv>
            <Link to={`/notes/noteLists/${props.noteList.id}`}><H2Notes style={{ color: props.noteList.color.hex }}>
                {props.noteList.textNoteList}
                <NotesEditSvg onClick={EditNoteListTitle} src={editSvg} alt='edivSvg' />
            </H2Notes></Link>
            <NotesItemsDiv>
                {!props.withoutEmpty && props.noteList.notes && !props.noteList.notes.length && <H2ForEmptyNotes>Заметки отсутствуют</H2ForEmptyNotes>}
                {props.noteList.notes && props.noteList.notes.map(note => (
                    <Note key={note.id} note={note} noteList={props.noteList} onEditNote={props.onEditNote} onRemoveNote={props.onRemoveNote} />
                ))}
                <AddNoteForm key={props.noteList.id} noteList={props.noteList} onAddNote={props.onAddNote} />
            </NotesItemsDiv>
        </NotesMainDiv>
    )
}

export default Notes