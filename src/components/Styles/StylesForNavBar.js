import { NavLink } from "react-router-dom";
import styled from "styled-components";

export const AppNavBar = styled.nav `
grid-area: nav;
background-color: #8b008b;
padding: 20px;
border-radius: 7px 7px 0px 0px;
`

export const DivForItemNav = styled.div `

`

export const NavLinkStyled = styled(NavLink) `
color: white;
text-decoration: none;
margin-right: 10px;

&.active {
    color: gold;
}
`