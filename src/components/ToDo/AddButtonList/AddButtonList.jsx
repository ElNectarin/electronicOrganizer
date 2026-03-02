import React, { useEffect, useState } from 'react'
import * as axios from "axios";

import Badge from '../../Badge/Badge'
import TodoMenu from '../Sidebar/TodoMenu';

import { InputForm, AddButtonListWrapper, AddListForm, CloseImgList, DivForInputFormList, DivForAddListButton, DivForBadge, AddImg, AddListButton } from '../../Styles/StylesForApp';

import CloseSvg from '../../../assets/img/close.svg'
import addSvg from '../../../assets/img/add.svg'

const AddButtonList = (props) => {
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

    const addList = () => {
        if (!inputValue) {
            alert('Введите название списка')
            return
        }
        setIsLoading(true)
        axios.post('http://localhost:5000/lists', {
            name: inputValue,
            colorId: selectedColor
        })
            .then(res => {
                const color = props.colors.filter(c => c.id === selectedColor)[0]
                const listObj = { ...res.data, color, tasks: [] }
                props.onAddList(listObj)
                onClose()
            })
            .catch(() => alert('Ошибка при добавлении списка'))
            .finally(() => { setIsLoading(false) })
    }

    return (
        <AddButtonListWrapper>
            <TodoMenu onClick={setVisibleForm}
                items={[{
                    className: 'addButton',
                    icon: <AddImg src={addSvg} alt='add icon' />,
                    name: 'Добавить список'
                }
                ]} />
            {visibleForm && <AddListForm>
                <CloseImgList src={CloseSvg} alt='close' onClick={onClose} />
                <DivForInputFormList>
                    <InputForm placeholder={'Добавить список'} value={inputValue} onChange={e => setInputValue(e.target.value)} />
                </DivForInputFormList>
                <DivForBadge className='colorss'>
                    {
                        props.colors.map(color =>
                            <Badge onClick={() => {
                                selectColor(color.id)
                            }} key={color.id} color={color.name} className={selectedColor === color.id && 'active'} />)
                    }
                </DivForBadge>
                <DivForAddListButton>
                    <AddListButton onClick={addList} className='AddDirect'>{isLoading ? 'Добавление...' : 'Добавить'}</AddListButton>
                </DivForAddListButton>
            </AddListForm>}
        </AddButtonListWrapper>
    )
}

export default AddButtonList