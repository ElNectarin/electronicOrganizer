import React from 'react'
import classNames from 'classnames'
import axios from 'axios'
import { useHistory } from 'react-router'

import Badge from '../../Badge/Badge'

import { AppSidebarMenuIcon, AppSidebarMenuImgRemove, AppSidebarMenuLi, AppSidebarMenuSpan, AppSidebarMenuUl } from '../../Styles/StylesForApp'

import RemoveSVG from '../../../assets/img/remove.svg'

const PhoneBookMenu = (props) => {
    let history = useHistory()

    const removePerson = (item) => {
        if (window.confirm('Вы действительно хотите удалить контакт?')) {
            axios.delete('http://localhost:5000/persons/' + item.id)
                .then(() => { props.onRemove(item.id) })
                .finally(() => history.push('/phonebook'))
        }
    }

    return (
        <AppSidebarMenuUl onClick={props.onClick}>
            {
                props.items.map((item, index) => (
                    <AppSidebarMenuLi key={index} className={classNames(item.className, { active: item.active ? item.active : props.activeItem && props.activeItem.id === item.id })} onClick={props.onClickItem ? () => { props.onClickItem(item) } : null}>
                        <AppSidebarMenuIcon>
                            {item.icon ? item.icon : <Badge color={item.color.name} />}
                        </AppSidebarMenuIcon>
                        <AppSidebarMenuSpan>{item.name}</AppSidebarMenuSpan>
                        {props.isRemovable && <AppSidebarMenuImgRemove src={RemoveSVG} alt='Remove icon' onClick={() => removePerson(item)} />}
                    </AppSidebarMenuLi>))
            }
        </AppSidebarMenuUl>
    )
}

export default PhoneBookMenu