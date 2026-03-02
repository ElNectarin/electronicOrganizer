import axios from 'axios'
import React from 'react'
import { Link } from 'react-router-dom'

import AddContactsInfoForm from './AddPersonInfoForm'
import ContactInfo from './ContactInfo/ContactInfo'

import { H2PersonNumber, H2PersonName, PhoneBooksContactInfos, DivPersonItems, H2ForEmptyPersonInfo, PersonEditSvg } from '../../Styles/StylesForPhoneBook'

import editSvg from '../../../assets/img/edit.svg'

const ContactInfos = (props) => {

    const EditContact = () => {
        const newPerson = window.prompt('Имя контакта', props.person.name)
        if (newPerson) {
            props.onEditPersonName(props.person.id, newPerson)
            axios.patch('http://localhost:5000/persons/' + props.person.id, {
                name: newPerson
            })
                .catch(() => {
                    alert('Ошибка изменения имени контакта')
                })
        }
    }

    const EditNumber = () => {
        const newPerson = window.prompt('Номер телефона', props.person.phone)
        if (newPerson && !isNaN(newPerson)) {
            props.onEditPersonNumber(props.person.id, newPerson)
            axios.patch('http://localhost:5000/persons/' + props.person.id, {
                phone: newPerson
            })
                .catch(() => {
                    alert('Ошибка изменения номера контакта')
                })
        } else {
            alert('Введите корректный номер')
        }
    }

    return (
        <PhoneBooksContactInfos>
            <Link to={`/phonebook/persons/${props.person.id}`}>
                <H2PersonName style={{ color: props.person.color.hex }}>
                    {props.person.name}
                    <PersonEditSvg onClick={EditContact} src={editSvg} alt='edivSvg' />
                </H2PersonName>
                <H2PersonNumber style={{ color: props.person.color.hex }}>
                    {props.person.phone}
                    <PersonEditSvg onClick={EditNumber} src={editSvg} alt='edivSvg' />
                </H2PersonNumber>
            </Link>
            <DivPersonItems>
                {!props.withoutEmpty && props.person.personinfo && !props.person.personinfo.length && <H2ForEmptyPersonInfo>Дополнительная контактная информация отсутствует</H2ForEmptyPersonInfo>}
                {props.person.personinfo && props.person.personinfo.map(infoPerson => (
                    <ContactInfo key={infoPerson.id} infoPerson={infoPerson} person={props.person} onEditPersonInfoWork={props.onEditPersonInfoWork} onRemovePersonInfo={props.onRemovePersonInfo} />
                ))}
                <AddContactsInfoForm key={props.person.id} person={props.person} onAddPersonInfo={props.onAddPersonInfo} />
            </DivPersonItems>
        </PhoneBooksContactInfos>
    )
}

export default ContactInfos