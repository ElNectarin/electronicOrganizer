import axios from 'axios'
import { useFormik } from 'formik'
import React from 'react'
import { Link } from 'react-router-dom'
import * as yup from "yup"
import Cookies from 'js-cookie'

import { AuthButton, DivForButtonRegister, DivFotButtons, DivLogin, ErrorDiv, ErrorSpan, FormForLogin, H2Login, InputLogin, LoginWrapper, WrapperForAppLogin } from '../Styles/StylesForLogin'

const Login = (props) => {

  const formik = useFormik({
    initialValues: {
      email: '',
      password: ''
    },
    onSubmit: (values) => {
      axios.post('http://localhost:5000/login/', values)
        .then(res => {
          Cookies.set(`users`, res.data.accessToken)
          window.location.reload()
        })
        .catch(() => alert('Неправильная почта или пароль'))
    },
    validationSchema: yup.object({
      email: yup.string().email('Введите настоящий адрес электронной почты')
        .required('Пожалуйста, введите почту'),
      password: yup
        .string()
        .required('Пожалуйста, введите пароль')
    })
  });
  return (
    <WrapperForAppLogin>
      <LoginWrapper>
        <FormForLogin onSubmit={formik.handleSubmit}>
          <H2Login>Вход</H2Login>
          <DivLogin>
            <InputLogin
              id="email"
              name="email"
              type="text"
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
              onChange={formik.handleChange}
              value={formik.values.password}
              placeholder='* Пароль'
            />
          </DivLogin>
          {formik.touched.password && formik.errors.password ? (
            <ErrorDiv><ErrorSpan>{formik.errors.password}</ErrorSpan></ErrorDiv>
          ) : null}
          <DivFotButtons>
            <AuthButton type="submit" disabled={!formik.dirty && !formik.isValid}>Войти</AuthButton>
            <DivForButtonRegister>
              <Link to='/registration'>У Вас нет аккаунта? Регистрация</Link>
            </DivForButtonRegister>
          </DivFotButtons>
        </FormForLogin>
      </LoginWrapper>
    </WrapperForAppLogin>
  );
}

export default Login