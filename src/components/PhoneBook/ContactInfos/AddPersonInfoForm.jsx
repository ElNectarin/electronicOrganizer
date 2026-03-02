import React, { useState } from 'react'
import axios from 'axios'
import { Formik } from 'formik'
import * as yup from "yup"

import { PhoneBookAddInfoButton, PhoneBookCancelInfoButton, PhoneBookFormForNewInfo, PhoneBookNewFormImg, PhoneBookNewFormInfo, PhoneBookNewFormSpan, PhoneBookTaskFormBlock, PointError } from '../../Styles/StylesForPhoneBook'
import { InputForm } from '../../Styles/StylesForApp'

import addSvg from '../../../assets/img/add.svg'

const AddPersonInfoForm = (props) => {
    const [visibleForm, setVisibleForm] = useState(false)
    const [isLoading, setIsLoading] = useState('')
    const toggleFormVisible = () => {
        setVisibleForm(!visibleForm)
    }

    const phoneRegExp = /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/
    const dateBirthRegExp = /^(?:0[1-9]|[12]\d|3[01])([/.-])(?:0[1-9]|1[012])\1(?:19|20)\d\d$/

    const validationsChema = yup.object({
        email: yup.string().email('Введите настоящий адрес электронной почты'),
        workPhone: yup.string().matches(phoneRegExp, 'Введите корректный номер телефона'),
        dateBirth: yup.string().matches(dateBirthRegExp, 'Введите корректную дату рождения'),
        webLink: yup.string().url('Введите корректный веб-адрес')
    })

    return (
        <PhoneBookFormForNewInfo>
            <Formik
                initialValues={{
                    personId: props.person.id,
                    workPhone: '',
                    dateBirth: '',
                    work: '',
                    email: '',
                    webLink: ''
                }}
                validationSchema={validationsChema}
                onSubmit={(values) => {
                    setIsLoading(true)
                    if (!(values.workPhone || values.dateBirth || values.work || values.email || values.webLink)) {
                        setIsLoading(false)
                        setVisibleForm(false)
                    } else {
                        axios.post('http://localhost:5000/personinfo/', {
                            personId: values.personId,
                            workPhone: values.workPhone,
                            dateBirth: values.dateBirth,
                            work: values.work,
                            email: values.email,
                            webLink: values.webLink
                        })
                            .then((res) => {
                                props.onAddPersonInfo(props.person.id, res.data)
                                toggleFormVisible()
                            })
                            .catch(() => alert('Ошибка при добавлении контактной информации'))
                            .finally(() => setIsLoading(false))
                    }
                }}
            >
                {({ values, errors, touched, handleChange, handleBlur, isValid, handleSubmit, dirty }) =>
                    !visibleForm ? <PhoneBookNewFormInfo onClick={toggleFormVisible}>
                        <PhoneBookNewFormImg src={addSvg} alt='Add icon' />
                        <PhoneBookNewFormSpan>Новая контактная информация</PhoneBookNewFormSpan>
                    </PhoneBookNewFormInfo>
                        :
                        <PhoneBookTaskFormBlock>
                            <InputForm value={values.workPhone} name="workPhone" placeholder='Добавить рабочий телефон' type='text' onChange={handleChange} onBlur={handleBlur} />
                            {touched.workPhone && errors.workPhone && <PointError>{errors.workPhone}</PointError>}
                            <InputForm value={values.dateBirth} name="dateBirth" placeholder='Добавить дату рождения' type='text' onChange={handleChange} onBlur={handleBlur} />
                            {touched.dateBirth && errors.dateBirth && <PointError>{errors.dateBirth}</PointError>}
                            <InputForm value={values.work} name="work" placeholder='Добавить работу' type='text' onChange={handleChange} onBlur={handleBlur} />
                            <InputForm value={values.email} name="email" placeholder='Добавить почту' type='text' onChange={handleChange} onBlur={handleBlur} />
                            {touched.email && errors.email && <PointError>{errors.email}</PointError>}
                            <InputForm value={values.webLink} name="webLink" placeholder='Добавить ссылку на сайт' type='text' onChange={handleChange} onBlur={handleBlur} />
                            {touched.webLink && errors.webLink && <PointError>{errors.webLink}</PointError>}
                            <PhoneBookAddInfoButton disabled={isLoading} onClick={handleSubmit} type="submit">{isLoading ? 'Добавление...' : 'Добавить информацию'}</PhoneBookAddInfoButton>
                            <PhoneBookCancelInfoButton onClick={toggleFormVisible}>Отмена</PhoneBookCancelInfoButton>
                        </PhoneBookTaskFormBlock>
                }
            </Formik>
        </PhoneBookFormForNewInfo>
    )
}

export default AddPersonInfoForm