import React from 'react'
import { CellWrapper, CurrentDay, DayWrapper, GridWrapper, RowInCell } from '../../Styles/StylesForCalendar'
import moment from 'moment'



const GridCalendar = (props) => {
    const day = props.startDay.clone().subtract(1, 'day')
    const daysStore = [...Array(props.totalDays)].map(() => day.add(1, 'day').clone())
    const isCurrentDay = (day) => moment().isSame(day, 'day');
    const isSelectedMonth =(day) => props.today.isSame(day, 'month')
    return (
        <>
            <GridWrapper isNavigation>
                {[...Array(7)].map((_, i) => (<CellWrapper isNavigation isSelectedMonth>
                    <RowInCell
                        justifyContent={'flex-end'} pr={1}>{moment().day(i + 1).format('ddd')}</RowInCell></CellWrapper>))}
            </GridWrapper>
            <GridWrapper>
                {
                    daysStore.map((dayItem) => (
                        <CellWrapper onClick={() => alert('click')}
                            key={dayItem.unix()}
                            isWeekend={dayItem.day() === 6 || dayItem.day() === 0}
                            isSelectedMonth ={isSelectedMonth(dayItem)}>
                            <RowInCell
                                justifyContent={'flex-end'}>
                                <DayWrapper>
                                    {!isCurrentDay(dayItem) && dayItem.format('D')}
                                    {isCurrentDay(dayItem) && <CurrentDay>{dayItem.format('D')}</CurrentDay>}
                                </DayWrapper>
                            </RowInCell>
                        </CellWrapper>
                    ))}</GridWrapper>
        </>
    )
}

export default GridCalendar