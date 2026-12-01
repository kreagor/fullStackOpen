import phonebookService from '../services/phonebook'

export const Name = (props) => {
  const { person } = props
  const handleDelete = (event) => {
    if (confirm(`Delete ${person.name}?`)) {
      console.log("ID", person.id)
      event.preventDefault()
      phonebookService.remove(person.id).then(res => {
        console.log("RES", res)
      })
    }
  }
    return (
      <form onSubmit={handleDelete}>  
        <p>{person.name} {person.number} <button type="submit">delete</button></p>
      </form>
    )
  }