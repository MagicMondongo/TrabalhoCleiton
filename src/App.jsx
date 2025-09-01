import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  var nome ="Rafa";

  const [name, setName] = useState()
  const [surname, setSurName] = useState()
 


  function mudarNome(event){
   nome = event.target.value;
   setName(event.target.value)

  }

  function mudarSobrenome(event){
    setSurName(event.target.value)
  }

  return (
    <>
      <p>Informe seu Nome: </p>
     <input onChange={mudarNome}/>
     <p>{nome}</p>
     <p>Esse e seu nome? {name}</p>
event.target.value;
     <p>Informe seu Sobrenome</p>
     <input onChange={mudarSobrenome}/>
     <p>Esse é seu sobrenome? {surname}</p>



    </>
  )
}

export default App
