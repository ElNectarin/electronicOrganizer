import React, { useEffect, useState } from 'react'
import * as axios from "axios";
import { Route, useHistory, withRouter } from 'react-router'

import TodoMenu from './Sidebar/TodoMenu'
import AddButtonList from './AddButtonList/AddButtonList'
import Tasks from './Tasks/Tasks'

import { SidebarForApp, WrapperForApp, DivForAppItems, ListImg } from '../Styles/StylesForApp'

import listSvg from '../../assets/img/list.svg'

const Todo = (props) => {
  const [lists, setLists] = useState(null)
  const [colors, setColors] = useState(null)
  const [activeItem, setActiveItem] = useState(null)
  let history = useHistory()

  useEffect(() => {
    axios.get('http://localhost:5000/lists?_expand=color&_embed=tasks').then((res) => setLists(res.data))
    axios.get('http://localhost:5000/colors').then((res) => setColors(res.data))
  }, [])


  const onCompleteTask = (listId, taskId, completed) => {
    const newList = lists.map(list => {
      if (list.id === listId) {
        list.tasks = list.tasks.map(task => {
          if (task.id === taskId) {
            task.completed = completed
          }
          return task
        })
      }
      return list
    })
    setLists(newList)
    axios
      .patch('http://localhost:5000/tasks/' + taskId, {
        completed
      })
      .catch(() => {
        alert('Не удалось обновить задачу')
      })
  }

  const onAddList = (obj) => {
    const newList = [...lists, obj]
    setLists(newList)
  }

  const onAddTask = (listId, taskObj) => {
    const newList = lists.map(item => {
      if (item.id === listId) {
        item.tasks = [...item.tasks, taskObj]
      }
      return item
    })
    setLists(newList)
  }

  const onEditTask = (listId, taskObj) => {
    const newTaskText = window.prompt('Текст задачи', taskObj.text)

    if (!newTaskText) {
      return
    }

    const newList = lists.map(list => {
      if (list.id === listId) {
        list.tasks = list.tasks.map(task => {
          if (task.id === taskObj.id) {
            task.text = newTaskText
          }
          return task
        });
      }
      return list
    })
    setLists(newList)
    axios
      .patch('http://localhost:5000/tasks/' + taskObj.id, {
        text: newTaskText
      })
      .catch(() => {
        alert('Не удалось обновить задачу');
      })
  }

  const onRemoveTask = (listId, taskId) => {
    if (window.confirm('Вы действительно хотите удалить задачу?')) {
      const newList = lists.map(item => {
        if (item.id === listId) {
          item.tasks = item.tasks.filter(task => task.id !== taskId)
        }
        return item
      })
      setLists(newList)
      axios.delete('http://localhost:5000/tasks/' + taskId).catch(() => {
        alert('Не удалось удалить задачу')
      })
    }
  }

  const onRemove = (id) => {
    const newLists = lists.filter(item => item.id !== id)
    setLists(newLists)
  }

  const onClickItem = (list) => {
    history.push(`/todo/lists/${list.id}`)
  }

  const onClickMain = () => {
    history.push(`/todo`)
  }

  const onEditListTitle = (id, title) => {
    const newList = lists.map(item => {
      if (item.id === id) {
        item.name = title
      }
      return item
    })
    setLists(newList)
  }

  useEffect(() => {
    const listId = history.location.pathname.split('lists/')[1]
    if (lists) {
      const list = lists.find(list => list.id === Number(listId))
      setActiveItem(list)
    }
  }, [lists, history.location.pathname])

  return (
    <WrapperForApp>
      <SidebarForApp>
        <TodoMenu
          onClickItem={onClickMain}
          items={[{
            icon: <ListImg src={listSvg} alt='List icon' />,
            name: 'Все задачи',
            active: history.location.pathname === '/todo'
          }]}
        />
        {lists ? (
          <TodoMenu items={lists} isRemovable={true} onRemove={onRemove} onClickItem={onClickItem} activeItem={activeItem} />)
          :
          ('Загрузка...')}
        <AddButtonList onAddList={onAddList} colors={colors} />
      </SidebarForApp>
      <DivForAppItems>
        <Route exact path='/todo'>{lists && lists.map(list => <Tasks key={list.id} list={list}
          onEditTitle={onEditListTitle} onAddTask={onAddTask} withoutEmpty onRemoveTask={onRemoveTask} onEditTask={onEditTask} onCompleteTask={onCompleteTask} />)}</Route>
        <Route path='/todo/lists/:id'>
          {lists && activeItem && <Tasks list={activeItem}
            onEditTitle={onEditListTitle} onAddTask={onAddTask} onRemoveTask={onRemoveTask} onEditTask={onEditTask} onCompleteTask={onCompleteTask} />}
        </Route>
      </DivForAppItems>
    </WrapperForApp>
  )
}

export default withRouter(Todo)