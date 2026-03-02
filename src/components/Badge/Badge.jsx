import React from 'react'
import classNames from 'classnames'
import { AppSidebarMenuMarkCircle } from '../Styles/StylesForApp'

const Badge = (props) => {
    return (
        <>
            <AppSidebarMenuMarkCircle onClick = {props.onClick} className={classNames('badge',{[`badge--${props.color}`]: props.color}, props.className)} />
        </>
    )
}

export default Badge
