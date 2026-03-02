import React from 'react'
import classNames from 'classnames'
import * as axios from "axios";
import { useHistory } from 'react-router';

import Badge from '../../Badge/Badge'

import { AppSidebarMenuIcon, AppSidebarMenuImgRemove, AppSidebarMenuLi, AppSidebarMenuSpan, AppSidebarMenuUl } from '../../Styles/StylesForApp';

import RemoveSVG from '../../../assets/img/remove.svg'

const NotesMenu = (props) => {
    let history = useHistory()

    const removeNoteList = (item) => {
        if (window.confirm('Вы действительно хотите удалить список заметок?')) {
            axios.delete('http://localhost:5000/noteLists/' + item.id)
                .then(() => { props.onRemove(item.id) })
                .finally(() => history.push('/notes'))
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
                        <AppSidebarMenuSpan>{item.textNoteList}{item.notes && ` (${item.notes.length})`}</AppSidebarMenuSpan>
                        {props.isRemovable && <AppSidebarMenuImgRemove src={RemoveSVG} alt='Remove icon' onClick={() => removeNoteList(item)} />}
                    </AppSidebarMenuLi>))
            }
        </AppSidebarMenuUl>
    )
}

export default NotesMenu