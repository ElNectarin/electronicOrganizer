import axios from 'axios'
import { useFormik } from 'formik'
import React from 'react'
import { useHistory } from 'react-router'
import * as yup from "yup"

import { AuthButton, DivLogin, DivRegButton, ErrorDiv, ErrorSpan, FormForLogin, H2Login, InputLogin, LoginWrapper, WrapperForAppLogin } from '../../Styles/StylesForLogin'

const Registration = (props) => {
  let history = useHistory()

  const formik = useFormik({
    initialValues: {
      name: '',
      surname: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    onSubmit: (values) => {
      axios.post('http://localhost:5000/register/', values)
        .then(res => history.push('/login'))
        .catch(() => alert('Пользователь с такой почтой уже существует'))
    },
    validationSchema: yup.object({
      name: yup.string()
        .min(2, 'Минимальная длина 2')
        .max(15, 'Должно быть 15 символов или меньше')
        .required('Это поле обязательно для заполнения'),
      surname: yup.string()
        .min(2, 'Минимальная длина 2')
        .max(15, 'Должно быть 15 символов или меньше')
        .required('Это поле обязательно для заполнения'),
      email: yup.string().email('Введите настоящий адрес электронной почты')
        .required('Это поле обязательно для заполнения'),
      password: yup
        .string()
        .required('Это поле обязательно для заполнения').min(8, "Пароль должен содержать не менее 8 символов")
        .matches(
          /^(?=.*[A-Z])(?=.*[a-z])(?=.*[@$!%*#?&])(?=.*[0-9])/,
          "Пароль должен содержать 1 строчную, 1 прописную букву, 1 цифру, 1 специальный знак"
        ),
      confirmPassword: yup.string().oneOf([yup.ref('password'), null], 'Пароли не совпадают')
    })
  }
  );
  return (
    <WrapperForAppLogin>
      <LoginWrapper>
        <FormForLogin onSubmit={formik.handleSubmit}>
          <H2Login>Регистрация</H2Login>
          <DivLogin>
            <InputLogin
              id="name"
              name="name"
              type="text"
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
              value={formik.values.name}
              placeholder='* Имя'
            />
          </DivLogin>
          {formik.touched.name && formik.errors.name ? (
            <ErrorDiv><ErrorSpan>{formik.errors.name}</ErrorSpan></ErrorDiv>
          ) : null}
          <DivLogin>
            <InputLogin
              id="surname"
              name="surname"
              type="text"
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
              value={formik.values.surname}
              placeholder='* Фамилия'
            />
          </DivLogin>
          {formik.touched.surname && formik.errors.surname ? (
            <ErrorDiv><ErrorSpan>{formik.errors.surname}</ErrorSpan></ErrorDiv>
          ) : null}
          <DivLogin>
            <InputLogin
              id="email"
              name="email"
              type="text"
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
              value={formik.values.email}
              placeholder='* Email'
            />
          </DivLogin>
          {formik.touched.email && formik.errors.email ? (
            <ErrorDiv><ErrorSpan>{formik.errors.email}</ErrorSpan></ErrorDiv>
          ) : null}
          <DivLogin>
            <InputLogin
              id="password"
              name="password"
              type="password"
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
              value={formik.values.password}
              placeholder='* Пароль'
            />
          </DivLogin>
          {formik.touched.password && formik.errors.password ? (
            <ErrorDiv><ErrorSpan>{formik.errors.password}</ErrorSpan></ErrorDiv>
          ) : null}
          <DivLogin>
            <InputLogin
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
              value={formik.values.confirmPassword}
              placeholder='* Подтвердите пароль'
            />
          </DivLogin>
          {formik.touched.confirmPassword && formik.errors.confirmPassword ? (
            <ErrorDiv><ErrorSpan>{formik.errors.confirmPassword}</ErrorSpan></ErrorDiv>
          ) : null}
          <DivRegButton>
            <AuthButton type="submit" disabled={!formik.dirty && !formik.isValid}>Зарегистрироваться</AuthButton>
          </DivRegButton>
        </FormForLogin>
      </LoginWrapper>
    </WrapperForAppLogin>
  );
}

export default Registration