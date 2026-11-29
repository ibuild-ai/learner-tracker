import { useRef, useState } from 'react'


function App() {
  const [learners, setLearners] = useState([
    { id: '1', name: 'Ada Testperson', contact: '07000000001', status: 'Active' },
    { id: '2', name: 'Bayo Sample', contact: '07000000002', status: 'Started' },
    { id: '3', name: 'Chioma Demo', contact: '07000000003', status: 'Active' },
    { id: '4', name: 'Dayo Example', contact: '07000000004', status: 'Dropped' },
    { id: '5', name: 'Emeka Placeholder', contact: '07000000005', status: 'Signed up' },
    { id: '6', name: 'Funmi Mockdata', contact: '07000000006', status: 'Active' }
  ])
  const [form, setForm] = useState({ name: '', contact: '', status: '' })
  const [message, setMessage] = useState({ text: '', type: '' })
  const nextId = useRef(learners.length + 1)
  const nameInputRef = useRef(null)

  function handleChange(event) {
    const { id, value } = event.target
    setForm((current) => ({ ...current, [id]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const name = form.name.trim()
    if (name === '') {
      setMessage({ text: 'Please enter a name.', type: 'error' })
      nameInputRef.current.focus()
      return
    }

    const newLearner = {
      id: String(nextId.current),
      name,
      contact: form.contact.trim(),
      status: form.status
    }
    nextId.current += 1

    setLearners((current) => [...current, newLearner])
    setForm({ name: '', contact: '', status: '' })
    setMessage({ text: `${newLearner.name} added successfully.`, type: 'success' })
    nameInputRef.current.focus()
  }

  return (
    <>
      <header>
        <h1>Learner Tracker</h1>
      </header>
      <main>
        <section>
          <h2>Add A Learner</h2>

          <form id="learner-form" onSubmit={handleSubmit}>
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="First Name Last Name"
              value={form.name}
              onChange={handleChange}
              ref={nameInputRef}
            />

            <label htmlFor="contact">Contact:</label>
            <input
              type="text"
              id="contact"
              name="contact"
              placeholder="+234 801 234 5678"
              value={form.contact}
              onChange={handleChange}
            />

            <label htmlFor="status">Status:</label>
            <select id="status" name="status" value={form.status} onChange={handleChange}>
              <option value="">Select Status</option>
              <option value="Signed up">Signed Up</option>
              <option value="Started">Started</option>
              <option value="Active">Active</option>
              <option value="Dropped">Dropped</option>
            </select>

            <button type="submit">Add Learner</button>
          </form>

          <p id="form-message" className={`message ${message.type}`}>{message.text}</p>
        </section>

        <section>
          <h2>Learners</h2>

          <table id="learner-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Contact</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody id="learner-rows">
              {learners.map((learner) => (
                <tr key={learner.id}>
                  <td>{learner.name}</td>
                  <td>{learner.contact}</td>
                  <td>{learner.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </>
  )
};
export default App
