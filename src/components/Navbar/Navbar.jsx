import React from 'react'

import { AppNavBar, DivForItemNav, NavLinkStyled } from '../Styles/StylesForNavBar';

const NavBar = (props) => {
    return (
        <AppNavBar>
            <DivForItemNav>
                {
                    (!props.user ?
                        <NavLinkStyled to="/login">Войти</NavLinkStyled>
                        :
                        <NavLinkStyled to="/logout">Выйти</NavLinkStyled>
                    )
                }
                <NavLinkStyled to="/calendar">Календарь</NavLinkStyled>
                <NavLinkStyled to="/todo">Задачи</NavLinkStyled>
                <NavLinkStyled to="/phonebook">Контакты</NavLinkStyled>
                <NavLinkStyled to="/notes">Заметки</NavLinkStyled>
            </DivForItemNav>
        </AppNavBar>)
}

export default NavBar;