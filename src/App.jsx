import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import Count from './components/Count'
import Button from './components/Button'
import Theme from './components/Theme'
import SubApp from './components/SubApp'
import LoginForm from './components/LoginForm'
import ListToDo from './components/ListToDo'


function App() {
  const [count, setCount] = useState(0)


  return (
    <>
        {/* <Count />
        <Button />
        <Theme />
        <LoginForm />
        <SubApp /> */}
        <ListToDo />
    </>
  )
}

export default App
