import React from 'react'
import axios from 'axios'
import { Formik } from 'formik'

import { DivForNote, DivForNoteImgCheck, DivForNoteImgClose, DivForNoteImgs, NoteDivCloseImg, NoteDivPenImg, NotesDivContainer, NoteTextArea } from '../../../Styles/StylesForNotes'

import Checksvg from '../../../../assets/img/checkCopy.svg'
import Removesvg from '../../../../assets/img/removeCopy.svg'

const Note = (props) => {

    return (
        <DivForNote>
            <Formik
                initialValues={{
                    textnote: props.note.textnote,
                }}
                onSubmit={(values) => {
                    axios.patch('http://localhost:5000/notes/' + props.note.id, {
                        textnote: values.textnote,
                    })
                }}
            >
                {({ values, touched, handleChange, handleBlur, isValid, handleSubmit, dirty }) =>
                    <NotesDivContainer key={props.note.id}>
                        <NoteTextArea name={`textnote`} type='text' placeholder='Текст заметки' value={values.textnote} onChange={handleChange} onBlur={handleBlur} ></NoteTextArea>
                        <DivForNoteImgs>
                            <DivForNoteImgCheck >
                                <NoteDivPenImg src={Checksvg} onClick={handleSubmit}
                                />
                            </DivForNoteImgCheck>
                            <DivForNoteImgClose onClick={() => props.onRemoveNote(props.noteList.id, props.note.id)}>
                                <NoteDivCloseImg src={Removesvg} />
                            </DivForNoteImgClose>
                        </DivForNoteImgs>
                    </NotesDivContainer>
                }
            </Formik>
        </DivForNote>
    )
}

export default Note