import React, { useState } from 'react'

const App = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    number: '',
    city: ''
  })

  const changeHandler = (e) => {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value
    })
  }

  const submitHandler = (e) => {
    e.preventDefault()
    console.log(formData)

    setFormData({
      name: '',
      email: '',
      number: '',
      city: ''
    })
  }

  return (
    <div>
      <h2 className='text-2xl font-bold mx-10'>Form Handler</h2>

      <div className='mx-40'>
        <form onSubmit={submitHandler}>

          <input
            name="name"
            value={formData.name}
            onChange={changeHandler}
            className='py-3 px-2 rounded border-2 text-xl bg-amber-200'
            type="text"
            placeholder='Enter Name'
          />

          <input
            name="email"
            value={formData.email}
            onChange={changeHandler}
            className='py-3 px-2 mt-2 rounded border-2 mx-5 text-xl bg-emerald-300'
            type="email"
            placeholder='Enter Email'
          /><br />

          <input
            name="number"
            value={formData.number}
            onChange={changeHandler}
            className='py-3 px-2 mt-2 rounded border-2 text-xl bg-emerald-500'
            type="text"
            placeholder='Enter Number'
          />

          <input
            name="city"
            value={formData.city}
            onChange={changeHandler}
            className='py-3 px-2 mt-2 rounded border-2 mx-5 text-xl bg-amber-600'
            type="text"
            placeholder='Enter City'
          /><br />

          <button className='py-3 px-4 text-xl w-40 rounded m-4 bg-lime-600 text-white font-bold'>
            Submit
          </button>

        </form>
      </div>
    </div>
  )
}

export default App
