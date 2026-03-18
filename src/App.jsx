import { useState } from "react";

import TicketForm from './components/TicketForm';

function App() {

  const [formData, setFormData] = useState({
    name: "",
    language: "",
    urgency: "low",
    updates: false,
    description: ""
  })

  function handleInput(e) {
    const value = (e.target.type === "checkbox" ? e.target.checked : e.target.value)
    setFormData({ ...formData, [e.target.name]: value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    console.log(formData)

  }

  return (
    <>
      <TicketForm formData={formData} setFormData={setFormData} handleInput={handleInput} handleSubmit={handleSubmit} />
    </>
  )
}

export default App