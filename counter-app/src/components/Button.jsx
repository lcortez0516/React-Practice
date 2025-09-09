import React from 'react'

const Button = ({text, style, onClick}) => {
  return (
    <button onClick={onClick} className={`${style} py-4 px-6 rounded mx-2 cursor-pointer text-white`}>{text}</button>
  )
}

export default Button