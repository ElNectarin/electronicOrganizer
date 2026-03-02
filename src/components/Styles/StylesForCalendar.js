import styled from 'styled-components'

// CALENDAR 
export const MainCallendarConteiner = styled.div `
    border-radius: 0px 0px 8px 8px;
    overflow: hidden;
`

//GRIDCALENDAR

export const GridWrapper = styled.div`
display: grid;
grid-template-columns: repeat(7, 1fr);
grid-gap: 2px;
background-color: ${props => props.isNavigation ? 'rgb(23, 19, 39)' : 'rgb(95, 91, 107)'};
${props => props.isNavigation && 'border-bottom: 1px solid rgb(95, 91, 107)'}
`
export const CellWrapper = styled.div`
    min-width: 140px;
    min-height: ${props => props.isNavigation ? 24 : 80}px;
    background-color: ${props => props.isWeekend ? 'rgb(70, 66, 88)' : 'rgb(23, 19, 39)'};
    color: ${props => props.isSelectedMonth ? 'rgb(255,255,255)' : 'rgb(85, 87, 89)'}

`
export const RowInCell = styled.div`
    display: flex;
    justify-content: ${props => props.justifyContent ? props.justifyContent : 'flex-start'};
    ${props => props.pr && `padding-right: ${props.pr * 8}px`}
`
export const DayWrapper = styled.div`
height: 33px;
width: 33px;
display: flex;
align-items: center;
justify-content: center;
margin: 2px;
`
export const CurrentDay = styled.div`
height: 100%;
width: 100%;
background: rgb(255, 0, 0);
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
`

// MONITOR

export const ButtonsWrapper = styled.div `
display: flex;
align-items: center;
`

export const DivWrapper = styled.div `
display: flex;
justify-content: space-between;
background-color: rgb(23, 19, 39);
color: rgb(255,255,255);
padding: 16px;
`
export const TextWrapper = styled.span `
font-size: 32px;
`

export const TitleWrapper = styled(TextWrapper) `
font-weight: bold;
margin-right: 8px;
`

export const ButtonWrapper =styled.button `
border: unset;
background-color: rgb(92, 93, 95);
height: 20px;
margin-right: 2px;
border-radius: 4px;
color: rgb(230, 230, 230);
outline: unset;
cursor: pointer;
`

export const TodayButton = styled(ButtonWrapper) `
padding-right: 16px;
padding-left: 16px;
font-weight: bold;
`

//NAAVIGATION

export const DivWrapperNavigation = styled.div `
background-color : rgb(70, 66, 88);
height: 48px;
`