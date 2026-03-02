import React from 'react'
import { ButtonsWrapper, ButtonWrapper, DivWrapper, TitleWrapper, TodayButton } from '../../Styles/StylesForCalendar'

const Monitor = ({today, prevHandler, todayHandler, nextHandler}) => {
    return (
        <DivWrapper>
            <div>
            <TitleWrapper>{today.format('MMMM')}</TitleWrapper>
            <TitleWrapper>{today.format('YYYY')}</TitleWrapper>
            </div>
            <ButtonsWrapper>
            <ButtonWrapper onClick = {prevHandler}> &lt; </ButtonWrapper>
            <TodayButton onClick = {todayHandler}>Today</TodayButton>
            <ButtonWrapper onClick = {nextHandler}> &gt; </ButtonWrapper>
            </ButtonsWrapper>
        </DivWrapper>
    )
}

export default Monitor