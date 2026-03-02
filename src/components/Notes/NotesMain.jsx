import React, { useEffect, useState } from 'react'
import { Route, useHistory, withRouter } from 'react-router'
import * as axios from "axios";

import NotesMenu from './Sidebar/NotesMenu'
import AddButtonNoteList from './AddButtonNoteList/AddButtonNoteList'
import Notes from './Notes/Notes'

import { SidebarForApp, WrapperForApp, DivForAppItems, ListImg } from '../Styles/StylesForApp'

import listSvg from '../../assets/img/list.svg'

const NotesMain = (props) => {
    const [noteLists, setNoteLists] = useState(null)
    const [colors, setColors] = useState(null)
    const [activeItem, setActiveItem] = useState(null)

    let history = useHistory()

    useEffect(() => {
        axios.get('http://localhost:5000/noteLists?_expand=color&_embed=notes').then((res) => setNoteLists(res.data))
        axios.get('http://localhost:5000/colors').then((res) => setColors(res.data))
    }, [])

    const onAddNoteList = (obj) => {
        const newNoteList = [...noteLists, obj]
        setNoteLists(newNoteList)
    }

    const onAddNote = (notelistId, noteObj) => {
        const noteList = noteLists.map(item => {
            if (item.id === notelistId) {
                item.notes = [...item.notes, noteObj]
            }
            return item
        })
        setNoteLists(noteList)
    }

    const onRemoveNote = (noteListId, noteId) => {
        if (window.confirm('Вы действительно хотите удалить заметку?')) {
            const newNoteList = noteLists.map(item => {
                if (item.id === noteListId) {
                    item.notes = item.notes.filter(note => note.id !== noteId);
                }
                return item;
            });
            setNoteLists(newNoteList);
            axios.delete('http://localhost:5000/notes/' + noteId).catch(() => {
                alert('Не удалось удалить заметку');
            });
        }
    }

    const onRemove = (id) => {
        const newNoteList = noteLists.filter(item => item.id !== id)
        setNoteLists(newNoteList)
    }

    const onClickItem = (noteList) => {
        history.push(`/notes/noteLists/${noteList.id}`)
    }

    const onClickMain = () => {
        history.push(`/notes`)
    }

    const onEditNoteListTitle = (id, title) => {
        const NewNoteList = noteLists.map(item => {
            if (item.id === id) {
                item.name = title
            }
            return item
        })
        setNoteLists(NewNoteList)
    }

    useEffect(() => {
        const noteListId = history.location.pathname.split('noteLists/')[1];
        if (noteLists) {
            const noteList = noteLists.find(list => list.id === Number(noteListId));
            setActiveItem(noteList)
        }
    }, [noteLists, history.location.pathname]);

    return (
        <WrapperForApp>
            <SidebarForApp>
                <NotesMenu
                    onClickItem={onClickMain}
                    items={[{
                        icon: <ListImg src={listSvg} alt='List icon' />,
                        textNoteList: 'Все заметки',
                        active: history.location.pathname === '/notes'
                    }]}
                />
                {noteLists ? (
                    <NotesMenu items={noteLists} isRemovable={true} onRemove={onRemove} onClickItem={onClickItem} activeItem={activeItem} />)
                    :
                    ('Загрузка...')}
                <AddButtonNoteList onAddNoteList={onAddNoteList} colors={colors} />
            </SidebarForApp>
            <DivForAppItems>
                <Route exact path='/notes'>{noteLists && noteLists.map(noteList => <Notes key={noteList.id} noteList={noteList}
                    onEditNoteListTitle={onEditNoteListTitle} onAddNote={onAddNote} withoutEmpty onRemoveNote={onRemoveNote} />)}</Route>
                <Route path='/notes/noteLists/:id'>
                    {noteLists && activeItem && <Notes noteList={activeItem}
                        onEditNoteListTitle={onEditNoteListTitle} onAddNote={onAddNote} onRemoveNote={onRemoveNote} />}
                </Route>
            </DivForAppItems>
        </WrapperForApp>
    )
}

export default withRouter(NotesMain)