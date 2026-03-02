import React from 'react'
import NavBar from './components/Navbar/Navbar';
import Calendar from '../src/components/Calendar/Calendar'
import { BrowserRouter, Redirect, Route, withRouter } from 'react-router-dom';
import PhoneBook from './components/PhoneBook/PhoneBook';
import Login from './components/Login/Login';
import Registration from './components/Login/Registration/Registration';
import Cookies from 'js-cookie';
import ProtectedRoute from './components/ProtectedRoutes/ProtectedRoutes';
import ToDo from '../src/components/ToDo/ToDo';
import NotesMain from '../src/components/Notes/NotesMain'
import Logout from './components/Login/Logout';
import { AppWrapper, AppWrapperContent } from './components/Styles/StylesForApp';

const App = () => {
  const user = Cookies.get(`users`)
  
  return (
    <BrowserRouter>
      <AppWrapper>
        <NavBar user={user} />
        <AppWrapperContent>
          <Route path='/login' render={() => <Login />} />
          <Route path='/registration' render={() => <Registration />} />
          <Redirect to = '/todo' />
          <ProtectedRoute path='/calendar' user={user} component={Calendar} />
          <ProtectedRoute path='/todo' user={user} component={ToDo} />
          <ProtectedRoute path='/phonebook' user={user} component={PhoneBook} />
          <ProtectedRoute path='/notes' user={user} component={NotesMain} />
          <ProtectedRoute path='/logout' user={user} component={Logout} />
        </AppWrapperContent>
      </AppWrapper>
    </BrowserRouter>
  )
}

export default withRouter(App)