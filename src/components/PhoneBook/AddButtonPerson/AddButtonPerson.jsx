import React, { useEffect, useState } from 'react'
import axios from 'axios'

import PhoneBookMenu from '../Sidebar/PhoneBookMenu'
import Badge from '../../Badge/Badge'

import { PhoneBookAddContactForm, PhoneBookDivForInputFormNumber } from '../../Styles/StylesForPhoneBook'
import { InputForm, AddButtonListWrapper, CloseImgList, DivForInputFormList, DivForBadge, AddImg, DivForAddListButton, AddListButton } from '../../Styles/StylesForApp'

import CloseSvg from '../../../assets/img/close.svg'
import addSvg from '../../../assets/img/add.svg'

const AddButtonPerson = (props) => {
    const [visibleForm, setVisibleForm] = useState(false)
    const [selectedColor, selectColor] = useState(3)
    const [isLoading, setIsLoading] = useState(false)
    const [inputValue, setInputValue] = useState('')
    const [inputValuePhone, setInputValuePhone] = useState('')

    useEffect(() => {
        if (Array.isArray(props.colors)) { selectColor(props.colors[0].id) }
    }, [props.colors])

    const onClose = () => {
        setVisibleForm(false)
        setInputValue('')
        setInputValuePhone('')
        selectColor(props.colors[0].id)
    }

    const addContact = () => {
        if (!(inputValue && inputValuePhone && !isNaN(inputValuePhone))) {
            alert('Введите имя или корректный телефон')
            return
        }
        setIsLoading(true)
        axios.post('http://localhost:5000/persons', {
            name: inputValue,
            phone: inputValuePhone,
            colorId: selectedColor
        })
            .then(res => {
                const color = props.colors.filter(c => c.id === selectedColor)[0]
                const contactObj = { ...res.data, color, personinfo: [] }
                props.onAddContact(contactObj)
                onClose()
            })
            .catch(() => alert('Ошибка при добавлении контакта'))
            .finally(() => { setIsLoading(false) })
    }

    return (
        <AddButtonListWrapper>
            <PhoneBookMenu onClick={setVisibleForm}
                items={[{
                    className: 'addButton',
                    icon: <AddImg src={addSvg} alt='add icon' />,
                    name: 'Добавить контакт'
                }]} />
            { visibleForm && <PhoneBookAddContactForm>
                <CloseImgList src={CloseSvg} alt='close' onClick={onClose} />
                <DivForInputFormList>
                    <InputForm placeholder={'ФИО'} value={inputValue} onChange={e => setInputValue(e.target.value)} />
                </DivForInputFormList>
                <PhoneBookDivForInputFormNumber>
                    <InputForm placeholder={'Номер телефона'} value={inputValuePhone} onChange={e => setInputValuePhone(e.target.value)} />
                </PhoneBookDivForInputFormNumber>
                <DivForBadge className='colorss'>
                    {
                        props.colors.map(color => <Badge onClick={() => {
                            selectColor(color.id)
                        }} key={color.id} color={color.name} className={selectedColor === color.id && 'active'} />)
                    }
                </DivForBadge>
                <DivForAddListButton>
                    <AddListButton onClick={addContact} className='AddDirect'>{isLoading ? 'Добавление...' : 'Добавить'}</AddListButton>
                </DivForAddListButton>
            </PhoneBookAddContactForm>
            }
        </AddButtonListWrapper>
    )
}

export default AddButtonPerson