import React, { useState } from 'react'

const Logging = ({handleLogin}) => {
    const [email,setEmail]= useState('');
    const [password,setPassword]= useState('');
const handleSubmit=(e)=>{
    e.preventDefault()
    console.log("data ",email,password)
    handleLogin(email,password);
    setEmail('');
    setPassword('');
}
  return (
    <div className='h-screen w-screen flex items-center justify-center '>
      <div className='border border-e-neutral-500 rounded-2xl p-20'>
      <form onSubmit={
    (e)=>{handleSubmit(e)}
      }
        className='flex flex-col items-center justify-center'>
        <input value={email} onChange={(e)=>{setEmail(e.target.value)}} required type="email" placeholder='Email' className='border-2 border-gray-300 rounded-md p-2 m-2'/>
        <input value={password} onChange={(e)=>{setPassword(e.target.value)}} required type="password" placeholder='Password' className='border-2 border-gray-300 rounded-md p-2 m-2'/>
        <button type='submit' className='bg-blue-500 text-white rounded-md p-2 m-2 w-full'>Log In</button>
      </form>
      </div>
    </div>
  )
}

export default Logging
