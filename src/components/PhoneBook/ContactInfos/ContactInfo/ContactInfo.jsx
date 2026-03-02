import React from 'react'
import * as yup from "yup"
import axios from 'axios'
import { Formik } from 'formik'

import { DivForPersonInfoImg, DivForPersonInfoImgs, PhoneBookCloseImg, PhoneBookDivForInfo, PhoneBookInfosDivContainer, PhoneBookPenImg, PointError, PointOfPerson } from '../../../Styles/StylesForPhoneBook'

import Removesvg from '../../../../assets/img/remove.svg'
import Checksvg from '../../../../assets/img/checkCopy.svg'

const ContactInfo = (props) => {
    const phoneRegExp = /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/
    const dateBirthRegExp = /^(?:0[1-9]|[12]\d|3[01])([/.-])(?:0[1-9]|1[012])\1(?:19|20)\d\d$/

    const validationsChema = yup.object({
        email: yup.string().email('Введите настоящий адрес электронной почты'),
        workPhone: yup.string().matches(phoneRegExp, 'Введите корректный номер телефона'),
        dateBirth: yup.string().matches(dateBirthRegExp, 'Введите корректную дату рождения'),
        webLink: yup.string().url('Введите корректный веб-адрес')
    })

    return (
        <PhoneBookDivForInfo >
            <Formik
                initialValues={{
                    workPhone: props.infoPerson.workPhone,
                    dateBirth: props.infoPerson.dateBirth,
                    work: props.infoPerson.work,
                    email: props.infoPerson.email,
                    webLink: props.infoPerson.webLink
                }}
                validationSchema={validationsChema}
                onSubmit={(values) => {
                    axios.patch('http://localhost:5000/personinfo/' + props.infoPerson.id, {
                        workPhone: values.workPhone,
                        dateBirth: values.dateBirth,
                        work: values.work,
                        email: values.email,
                        webLink: values.webLink
                    })
                }}
            >
                {({ values, errors, touched, handleChange, handleBlur, isValid, handleSubmit, dirty }) =>
                    <PhoneBookInfosDivContainer key={props.infoPerson.id}>
                        <PointOfPerson name={`workPhone`} type='text' placeholder='Рабочий номер' value={values.workPhone} onChange={handleChange} onBlur={handleBlur}></PointOfPerson>
                        {touched.workPhone && errors.workPhone && <PointError>{errors.workPhone}</PointError>}
                        <PointOfPerson type='text' name={`dateBirth`} placeholder='Дата рождения' value={values.dateBirth} onChange={handleChange} onBlur={handleBlur}></PointOfPerson>
                        {touched.dateBirth && errors.dateBirth && <PointError>{errors.dateBirth}</PointError>}
                        <PointOfPerson type='text' name={`work`} placeholder='Сведения о работе' value={values.work} onChange={handleChange} onBlur={handleBlur}></PointOfPerson>
                        <PointOfPerson type='text' name={`email`} placeholder='Email' value={values.email} onChange={handleChange} onBlur={handleBlur}></PointOfPerson>
                        {touched.email && errors.email && <PointError>{errors.email}</PointError>}
                        <PointOfPerson type='text' name={`webLink`} placeholder='Ссылка на сайт' value={values.webLink} onChange={handleChange} onBlur={handleBlur}></PointOfPerson>
                        {touched.webLink && errors.webLink && <PointError>{errors.webLink}</PointError>}
                        <DivForPersonInfoImgs>
                            <DivForPersonInfoImg >
                                <PhoneBookPenImg src={Checksvg} onClick={handleSubmit}
                                />
                            </DivForPersonInfoImg>
                            <DivForPersonInfoImg onClick={() => props.onRemovePersonInfo(props.person.id, props.infoPerson.id)}>
                                <PhoneBookCloseImg src={Removesvg} />
                            </DivForPersonInfoImg>
                        </DivForPersonInfoImgs>
                    </PhoneBookInfosDivContainer>
                }
            </Formik>
        </PhoneBookDivForInfo>
    )
}

export default ContactInfo