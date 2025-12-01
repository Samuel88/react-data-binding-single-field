import { use, useState } from 'react'
import './App.css'

function App() {
  const [firstName, setFirstName] = useState('Marco');
  const [lastName, setLastName] = useState('Rossi');

  function changeHandler(event) {
    const value = event.target.value;
    const name = event.target.name;

    if (name === 'name') {
      setFirstName(value);
    } else if (name === 'lastname') {
      setLastName(value);
    }
  }

  function submitHandler(event) {
    event.preventDefault();
    console.log(`Il tuo nome è ${firstName}, il tuo cognome è ${lastName}`);
  }

  return (
    <>
      <h1>{firstName} - {lastName}</h1>
      <form onSubmit={submitHandler}>
        <label htmlFor="nome">Nome
          <input id="nome"
            type="text"
            name="name"
            value={firstName}
            onChange={changeHandler} />
        </label>
        <label htmlFor="lastname">Cognome
          <input id="lastname"
            type="text"
            name="lastname"
            value={lastName}
            onChange={changeHandler} />
        </label>
        <button type="submit">
          Invia
        </button>
      </form>
    </>
  )
}

export default App
