import React from 'react'
import Cookies from "js-cookie"
import { useHistory } from "react-router"

import { DivForButtonCancel, H2Login, LoginWrapper, LogoutButton, LogoutButtonCancel, WrapperForAppLogin } from "../Styles/StylesForLogin"

const Logout = () => {
    let history = useHistory()

    return (
        <WrapperForAppLogin>
            <LoginWrapper>
                <H2Login>Выход</H2Login>
                <DivForButtonCancel>
                    <LogoutButton onClick={
                        () => {
                            Cookies.remove('users')
                            history.push('/login')
                            window.location.reload();
                        }}>Выйти</LogoutButton>
                    <LogoutButtonCancel onClick={() => history.push('/calendar')}>Отмена</LogoutButtonCancel>
                </DivForButtonCancel>
            </LoginWrapper>
        </WrapperForAppLogin>
    )
}

export default Logout