import React, { useState } from 'react'
import Button from './components/Button'

const App = () => {
const [counter, setCounter] = useState(0)

  // add function
  const add = () => {
    setCounter((prev)=> prev + 1)
  }
  // undo function
  const minus = () => {
    setCounter((prev)=> prev - 1)
  }


  return (
    <div className='h-screen flex flex-col items-center justify-center bg-slate-50'>
      <section className='flex flex-col items-center bg-white p-4 rounded-lg space-y-4 shadow-md'>
        <h1 className='text-2xl'>Counter</h1>
        <p>{counter}</p>

        <div>        
        <Button text = "+" style="bg-green-500" onClick ={add}></Button>
        <Button text = "-" style="bg-amber-600" onClick = {minus}></Button>
        </div>
      </section>
    </div>
  )
}

export default App