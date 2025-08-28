import React, { useCallback, useEffect, useRef, useState } from 'react'

function App() {

const [length, setLength] = useState(6)  
const [allowNumber, setAllowNumber] = useState(false)
const [allowChar, setAllowChar] = useState(false)  
const [password, setPassword] = useState("pass")
const passRef = useRef(null)

const passGenerator = useCallback(()=>{
  let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
  let pass= ""
  
  if(allowNumber) str+='0123456789'
  if(allowChar) str+='!@#$%^&*()_+-=:;"><{}'

  for(let i=0 ; i<length ;i++){
  let char = Math.floor(Math.random()*str.length+1)
  pass += str.charAt(char)
  }
     setPassword(pass)

},[length, allowNumber, allowChar, setPassword])

const copyTo = useCallback(()=>{
  passRef.current?.select()
  window.navigator.clipboard.writeText(password)
},[password])

useEffect(()=>{passGenerator()},[length,allowNumber,allowChar])


  return (
    <div className='w-full h-screen flex justify-center items-center'>
    <div className='px-6 py-6 bg-gray-400 rounded-lg'>
      <h1 className='text-center bg-orange-600'>Password Generator</h1>
      <div className='my-4 flex justify-center '>
        <input type="text"
        placeholder='password'
        ref={passRef}
        value={password}
        className='rounded-lg w-full text-center' />
        <button 
        onClick={copyTo}
        className='bg-orange-500 pronded-md ml-3 hover:bg-orange-600'
        >copy</button>
      </div>
      <div>
        <input type="range"
        onChange={(e)=>setLength(e.target.value)}
        id='range' 
        value={length}
        min={8}
        max={24}
        />
        <label htmlFor="range"
        className='ml-2'
        >{length} length</label>

        <input type="checkbox"
        onChange={()=>setAllowNumber((pre)=>!pre)}
        id='numberAllow'
        value={allowNumber}
        className='cursor-pointer'/>
        <label htmlFor="numberAllow">Number</label>

        <input type="checkbox"
        onChange={()=>setAllowChar((pre)=>!pre)}
        value={allowChar}
        id='charAllow'
        className='cursor-pointer'/>
        <label htmlFor="charAllow">Charecter</label>

      </div>
    </div>
    </div>
  )
}

export default App