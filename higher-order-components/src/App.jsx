import { useState } from 'react'
import { printProps } from './printProps'
import './App.css'
import { UserInfo } from './UserInfo'
import { withUser } from './withUser';

const UserInfoWrapped = withUser(printProps(UserInfo), 57);

function App() {
  // const userData = {
  //   name:'John Doe', 
  //   age:54, 
  //   hairColor:'brown', 
  //   hobbies:['swimming', 'bicycling', 'video games']
  // };
  return (
      <UserInfoWrapped />
  )
}

export default App
