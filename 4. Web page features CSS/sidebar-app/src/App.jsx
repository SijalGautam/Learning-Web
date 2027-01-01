import { useState, useEffect, useRef } from 'react'

import Button from "./button.jsx"

function App() {

const [open, setOpen] = useState(false)
const docRef = useRef(null)


function openHandle() {
  setOpen(true)
} 
function closeHandle() {
  setOpen(false)
} 

useEffect(()=>{
  function handleOut(event){
    if(!docRef.current.contains(event.target) && open){
      setOpen(false)
    }




  }document.addEventListener("mousedown",handleOut)
  return()=>{
  document.removeEventListener("mousedown",handleOut)
}
}
  ,[open]
)



  return (
    <>
    <div className=" ">
      <div className={`h-[100dvh] w-100 bg-neutral-700
      fixed left-0 top-0 
      ${open? "-translate-x-0":"-translate-x-full"}
      z-10
      transition duration-100 ease-out
      overflow-auto
       `}
       ref={docRef}
       >


      </div>



</div>
<div className={`fixed h-full w-full bg-neutral-950
            select-none 
          ${open? "opacity-20 pointer-events-none":"-z-10 opacity-0 pointer-events-none"}
`}

>
    </div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>
<div className='flex justify-between select-none'>
     <div>🪧</div>
     <Button handle={openHandle}></Button>
     
</div>


 
       
    
     

    </>
  )
}

export default App
