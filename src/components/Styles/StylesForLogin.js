import styled from 'styled-components'
import { WrapperForApp } from './StylesForApp'

export const H2Login = styled.h2 `
    text-align: left;
    font-weight: 200;
    font-size: 1.6em;
    margin: 15px 25px 10px 25px;
    border-bottom: 1px solid #eeeeee;
    color: #474747;
    padding-bottom: 10px;
`


export const WrapperForAppLogin = styled(WrapperForApp) `
border: 0;
box-shadow: none;
`


export const LoginWrapper = styled.div `
background: #fff;
align-items: center;
margin: auto;
min-width: 500px;
max-width: 500px;
min-height: 500px;
position: relative;
`

export const DivLogin = styled.div `
display: flex;
justify-content: space-between;
flex-wrap: wrap;
`
export const LoginLabel = styled.label `
margin: 0 auto;
font-size: 20px;
width: 100%;
opacity: 0.8;
`

export const InputLogin = styled.input `
margin: auto;
height: 35px;
width: 50%;
opacity: 0.5;
border: 0;
border-bottom: 1px solid #000;
margin-top: 30px;

:focus {
    opacity: 1;
}

:valid {
    opacity: 1;
}
`

export const DivFotButtons = styled.div `
display: flex;
flex-wrap: wrap;
margin-top: 50px;
`
export const DivForButtonCancel = styled(DivFotButtons) `
margin-top: 135px;
`

export const ButtonRegistration = styled.button `

`

export const FormForLogin = styled.form `
`


export const AuthButton = styled.button `
height: 50px;
width: 75%;
font-size: 20px;
margin: auto;
background-color: #1376f7;
color: #fff;
border-radius: 25px;
border: 0;
cursor: pointer;

:hover {
    background-color: #0d5fca;
}

:active {
    background-color: #1376f7;
}

:disabled {
    background-color: grey;
}


transition: border-color 0.15s ease-in-out, background-color 0.15s ease-in-out;
`

export const LogoutButton = styled(AuthButton) `
padding-top: 5px;
`
export const LogoutButtonCancel = styled(AuthButton) `
margin-top: 30px;
`


export const DivRegButton = styled(DivFotButtons) `
margin: 35px 0 15px 0;
`

export const DivForButtonRegister = styled.div `
padding-bottom: 25px;
    bottom: 0;
    position: absolute;
    margin-left: 135px;

a {
    text-decoration: none;
    margin-top: 20px;
    font-size: 14px;
    margin-bottom: 10px;
    bottom: 0;
    color: black;
}
`

export const ErrorDiv = styled.div `
padding-top: 5px;
margin-left: 123px;
`

export const ErrorSpan = styled.span `
color: red;
`