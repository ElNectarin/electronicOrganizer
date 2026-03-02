import moment from 'moment'
import { useEffect, useState } from 'react'
import { MainCallendarConteiner } from '../Styles/StylesForCalendar'
import GridCalendar from './GridCalendar/GridCalendar'
import Monitor from './Monitor/Monitor'
import Navigation from './Navigation/Navigation'

const url = 'http://localhost:5000'
const totalDays =42

const Calendar = () => {

    moment.updateLocale("en", { week: { dow: 1 } })
    //const today = moment()
    const [today, setToday] = useState(moment())
    const startDay = today.clone().startOf('month').startOf('week')
    const prevHandler = () => {
        setToday(prev => prev.clone().subtract(1, 'month'))
    }
    const todayHandler = () => {
        setToday(moment())
    }
    const nextHandler = () => {
        setToday(next => next.clone().add(1, 'month'))
    }


    const [events, setEvents] = useState([])
    const startDateQuery = startDay.clone().format('X')
    const endDateQuery = startDay.clone().add(totalDays, 'days').format('X')
    useEffect(() => {
        fetch(`${url}/events?date_gte=${startDateQuery}&date_lte=${endDateQuery}`)
        .then(res => res.json())
        .then(res => {
            console.log('Response', res)
            setEvents(res)
        })
    }, [])

    return (
        <MainCallendarConteiner>
            <Navigation />
            <Monitor today={today}
            prevHandler ={prevHandler}
        todayHandler = {todayHandler}
        nextHandler = {nextHandler} />
            <GridCalendar startDay={startDay} today={today} totalDays = {totalDays} />
        </MainCallendarConteiner>
    )

}

export default Calendar