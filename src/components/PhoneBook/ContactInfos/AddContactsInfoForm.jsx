import axios from 'axios'
import React, { useState } from 'react'
import { PhoneBookFormForNewInfo, PhoneBookNewFormInfo, PhoneBookTaskFormBlock } from '../../Styles/StylesForPhoneBook'
import { InputForm, TodoAddListButton, TodoAddListButtonCancel, ToDoNewFormTaskImg, ToDoNewFormTaskSpan } from '../../Styles/StylesForTodo'

import addSvg from '../../../assets/img/add.svg'

const AddContactsInfoForm = (props) => {
    const [visibleForm, setVisibleForm] = useState(false)
    const [inputValueWorkPhone, setInputValueWorkPhone] = useState('')
    const [inputValueDateBirth, setInputValueDateBirth] = useState('')
    const [inputValueWork, setInputValueWork] = useState('')
    const [inputValueEmail, setInputValueEmail] = useState('')
    const [isLoading, setIsLoading] = useState('')

    const toggleFormVisible = () => {
        setVisibleForm(!visibleForm)
        setInputValueWorkPhone('')
        setInputValueDateBirth('')
        setInputValueWork('')
    }

    const addContactInfo = () => {
        const obj = {
            "personId": props.person.id,
            "workPhone": inputValueWorkPhone,
            "dateBirth": inputValueDateBirth,
            "work": inputValueWork,
            "email": inputValueEmail
        }
        setIsLoading(true)
        if(!(!isNaN(inputValueWorkPhone) || inputValueDateBirth || inputValueWork || inputValueEmail)) {
            setIsLoading(false)
            setVisibleForm(false)
        } else {
        axios.post('http://localhost:5000/personinfo', obj)
            .then((res) => {
                props.onAddPersonInfo(props.person.id, res.data)
                toggleFormVisible()
            })
            .catch(() => alert('Ошибка при добавлении контактной информации'))
            .finally(() => setIsLoading(false))
        }
    }

    return (
        <PhoneBookFormForNewInfo>
            {!visibleForm ? <PhoneBookNewFormInfo onClick={toggleFormVisible}>
                <ToDoNewFormTaskImg src={addSvg} alt='Add icon' />
                <ToDoNewFormTaskSpan>Новая контактная информация</ToDoNewFormTaskSpan>
            </PhoneBookNewFormInfo>
            :
            <PhoneBookTaskFormBlock>
                <InputForm value={inputValueWorkPhone} placeholder='Добавить рабочий телефон' type='text' onChange={e => setInputValueWorkPhone(e.target.value)} />
                <InputForm value={inputValueDateBirth} placeholder='Добавить дату рождения' type='text' onChange={e => setInputValueDateBirth(e.target.value)} />
                <InputForm value={inputValueWork} placeholder='Добавить работу' type='text' onChange={e => setInputValueWork(e.target.value)} />
                <InputForm value={inputValueEmail} placeholder='Добавить почту' type='text' onChange={e => setInputValueEmail(e.target.value)} />
                    <TodoAddListButton disabled={isLoading} onClick={addContactInfo} className='button'>{isLoading ? 'Добавление...' : 'Добавить задачу'}</TodoAddListButton>
                    <TodoAddListButtonCancel onClick={toggleFormVisible} className='button'>Отмена</TodoAddListButtonCancel>
            </PhoneBookTaskFormBlock>
            }
        </PhoneBookFormForNewInfo>
    )
}

export default AddContactsInfoForm
