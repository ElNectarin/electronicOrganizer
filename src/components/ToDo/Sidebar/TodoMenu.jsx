import React from 'react'
import classNames from 'classnames'
import * as axios from "axios";
import { useHistory } from 'react-router';

import Badge from '../../Badge/Badge'

import { AppSidebarMenuLi, AppSidebarMenuUl, AppSidebarMenuIcon, AppSidebarMenuSpan, AppSidebarMenuImgRemove } from '../../Styles/StylesForApp';

import RemoveSVG from '../../../assets/img/remove.svg'

const TodoMenu = (props) => {
    let history = useHistory()

    const removeList = (item) => {
        if (window.confirm('Вы действительно хотите удалить список?')) {
            axios.delete('http://localhost:5000/lists/' + item.id)
                .then(() => { props.onRemove(item.id) })
                .finally(() => history.push('/todo'))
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
                        <AppSidebarMenuSpan>{item.name}{item.tasks && ` (${item.tasks.length})`}</AppSidebarMenuSpan>
                        {props.isRemovable && <AppSidebarMenuImgRemove src={RemoveSVG} alt='Remove icon' onClick={() => removeList(item)} />}
                    </AppSidebarMenuLi>))
            }
        </AppSidebarMenuUl>
    )
}

export default TodoMenu