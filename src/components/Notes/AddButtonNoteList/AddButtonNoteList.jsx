import React, { useEffect, useState } from 'react'
import * as axios from "axios";

import NotesMenu from '../Sidebar/NotesMenu'
import Badge from '../../Badge/Badge'

import { AddImg, CloseImgList, DivForInputFormList, InputForm, DivForAddListButton, AddListButton, AddButtonListWrapper, AddListForm, DivForBadge } from '../../Styles/StylesForApp'

import CloseSvg from '../../../assets/img/close.svg'
import addSvg from '../../../assets/img/add.svg'

const AddButtonNoteList = (props) => {
    const [visibleForm, setVisibleForm] = useState(false)
    const [selectedColor, selectColor] = useState(3)
    const [isLoading, setIsLoading] = useState(false)
    const [inputValue, setInputValue] = useState('')

    useEffect(() => {
        if (Array.isArray(props.colors)) { selectColor(props.colors[0].id) }
    }, [props.colors])

    const onClose = () => {
        setVisibleForm(false)
        setInputValue('')
        selectColor(props.colors[0].id)
    }

    const addNoteList = () => {
        if (!inputValue) {
            alert('Введите название списка заметок')
            return
        }
        setIsLoading(true)
        axios.post('http://localhost:5000/noteLists', {
            textNoteList: inputValue,
            colorId: selectedColor
        })
            .then(res => {
                const color = props.colors.filter(c => c.id === selectedColor)[0]
                const noteListObj = { ...res.data, color, notes: [] }
                props.onAddNoteList(noteListObj)
                onClose()
            })
            .catch(() => alert('Ошибка при добавлении списка заметок'))
            .finally(() => { setIsLoading(false) })
    }

    return (
        <AddButtonListWrapper>
            <NotesMenu onClick={setVisibleForm}
                items={[{
                    className: 'addButton',
                    icon: <AddImg src={addSvg} alt='add icon' />,
                    textNoteList: 'Добавить название заметки'
                }
                ]} />
            {visibleForm && <AddListForm>
                <CloseImgList src={CloseSvg} alt='close' onClick={onClose} />
                <DivForInputFormList>
                    <InputForm placeholder={'Добавить название заметки'} value={inputValue} onChange={e => setInputValue(e.target.value)} />
                </DivForInputFormList>
                <DivForBadge className='colorss'>
                    {
                        props.colors.map(color => <Badge onClick={() => {
                            selectColor(color.id)
                        }} key={color.id} color={color.name} className={selectedColor === color.id && 'active'} />)
                    }
                </DivForBadge>
                <DivForAddListButton>
                    <AddListButton onClick={addNoteList} className='AddDirect'>{isLoading ? 'Добавление...' : 'Добавить'}</AddListButton>
                </DivForAddListButton>
            </AddListForm>}
        </AddButtonListWrapper>
    )
}

export default AddButtonNoteList