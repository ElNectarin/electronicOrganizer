import React, { useEffect, useState } from 'react'
import { Route, useHistory } from 'react-router'
import axios from 'axios'

import PhoneBookMenu from './Sidebar/PhoneBookMenu'
import ContactInfos from './ContactInfos/ContactInfos'
import AddButtonPerson from './AddButtonPerson/AddButtonPerson'
import Search from '../Search/Search'

import { DivForAppItems, ListImg, SidebarForApp, WrapperForApp } from '../Styles/StylesForApp'

import listSvg from '../../assets/img/list.svg'

const PhoneBook = () => {
  const [activeItem, setActiveItem] = useState(null)
  const [persons, setPersons] = useState(null)
  const [colors, setColors] = useState(null)

  let history = useHistory()

  useEffect(() => {
    axios.get('http://localhost:5000/persons?_expand=color&_embed=personinfo').then((res) => setPersons(res.data))
    axios.get('http://localhost:5000/colors').then((res) => setColors(res.data))
  }, [])

  const onClickItem = (person) => {
    history.push(`/phonebook/persons/${person.id}`)
  }

  const onClickMain = () => {
    history.push(`/phonebook`)
  }

  const onAddPerson = (obj) => {
    const newPerson = [...persons, obj]
    setPersons(newPerson)
  }

  const onEditPersonName = (id, personName) => {
    const newPerson = persons.map(item => {
      if (item.id === id) {
        item.name = personName
      }
      return item
    })
    setPersons(newPerson)
  }

  const onEditPersonNumber = (id, personNumber) => {
    const newPerson = persons.map(item => {
      if (item.id === id) {
        item.phone = personNumber
      }
      return item
    })
    setPersons(newPerson)
  }

  const onAddPersonInfo = (personId, infoObj) => {
    const newPerson = persons.map(item => {
      if (item.id === personId) {
        item.personinfo = [...item.personinfo, infoObj]
      }
      return item
    })
    setPersons(newPerson)
  }

  const onRemove = (id) => {
    const newPerson = persons.filter(item => item.id !== id)
    setPersons(newPerson)
  }

  const onRemovePersonInfo = (personId, personInfoId) => {
    if (window.confirm('Вы действительно хотите контактную информацию?')) {
      const newPerson = persons.map(item => {
        if (item.id === personId) {
          item.personinfo = item.personinfo.filter(infoPerson => infoPerson.id !== personInfoId);
        }
        return item;
      });
      setPersons(newPerson);
      axios.delete('http://localhost:5000/personinfo/' + personInfoId)
        .catch(() => {
          alert('Не удалось удалить контактную информацию');
        });
    }
  }


  useEffect(() => {
    const personId = history.location.pathname.split('persons/')[1];
    if (persons) {
      const person = persons.find(person => person.id === Number(personId));
      setActiveItem(person)
    }
  }, [persons, history.location.pathname]);

  return (
    <WrapperForApp>
      <SidebarForApp>
        <PhoneBookMenu onClickItem={onClickMain} items={[{
          icon: <ListImg src={listSvg} alt='List icon' />,
          name: 'Все контакты',
          active: history.location.pathname === '/phonebook'
        }]}
        />
        {persons ? (<>
          <Search history={history} persons={persons} onClickItem={onClickItem} />
          <PhoneBookMenu items={persons} isRemovable={true} onClickItem={onClickItem} onRemove={onRemove} activeItem={activeItem} /></>)
          :
          ('Загрузка...')

        }
        <AddButtonPerson onAddContact={onAddPerson} colors={colors} />
      </SidebarForApp>
      <DivForAppItems className='todo__tasks'>
        <Route exact path='/phonebook'>{persons && persons.map(person => <ContactInfos key={person.id} person={person}
          onEditPersonName={onEditPersonName} onAddPersonInfo={onAddPersonInfo} withoutEmpty onRemovePersonInfo={onRemovePersonInfo} onEditPersonNumber={onEditPersonNumber} />
        )}</Route>
        <Route path='/phonebook/persons/:id'>
          {persons && activeItem && <ContactInfos person={activeItem}
            onEditPersonName={onEditPersonName} onEditPersonNumber={onEditPersonNumber} onAddPersonInfo={onAddPersonInfo} onRemovePersonInfo={onRemovePersonInfo} />}
        </Route>
      </DivForAppItems>
    </WrapperForApp>
  )
}

export default PhoneBook