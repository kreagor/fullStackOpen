import { useState, useEffect } from 'react'
import { AddPerson } from './components/AddPerson'
import { Filter } from './components/Filter'
import { DisplayPersons } from './components/DisplayPersons'
import phonebookService from './services/phonebook'
const App = () => {
  const [persons, setPersons] = useState([]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [searchString, setSearchString] = useState('')

  useEffect(() => {
      phonebookService.getAll()
      .then(res => {
        setPersons(res.data)
      })
  })

  const handleSubmit = (event) => {
    event.preventDefault()
      if (!newName) {
        alert('Name missing!')
      } else if (!newNumber) {
        alert('Number missing!')
      } else {
        const personObject = {
          name: newName,
          number: newNumber
        }
        if (persons.find(person => person.name.toLowerCase() == newName.toLowerCase() )) {
          if (confirm(`${newName} is already in the phonebook, replace existing number?`)) {
            const updatePerson = persons.find(person => person.name.toLowerCase() == newName.toLowerCase() )
            phonebookService.update(updatePerson.id, personObject)
            setNewName('')
            setNewNumber('')
          } else {
            setNewName('')
            setNewNumber('')
          }
        } else {
          phonebookService.create(personObject)
          setNewName('')
          setNewNumber('')
      }
    }
  }

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  const handleSearch = (event) => {
    setSearchString(event.target.value.toLowerCase())
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <div>
        <Filter value={searchString} onChange={handleSearch}/>
      </div>
      <form onSubmit={handleSubmit}>
        <h2>Add new</h2>
        <div>
          <AddPerson nameValue={newName} onChangeName={handleNameChange}
          numberValue={newNumber} onChangeNumber={handleNumberChange}/>
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
        <div>
          <DisplayPersons persons={persons} searchString={searchString} />
        </div>
    </div>
  )
}

export default App
