import { useState, useEffect } from "react"



function App() {

  const [open, setOpen] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  

 function handle(){console.log(open)
//   setOpen(o=>!o)  toast are not toggleable
setOpen(true)
    
  }
  let timer

useEffect(()=>{
  if (open && !isHovered) {
    timer =  setTimeout(()=>setOpen(false), 3000)
      console.log(open)
    }
 
   return ()=>clearTimeout(timer)
},[open, isHovered]

)

  

  return (
    <>
      <div className={`
      w-150 h-fit bg-amber-200 p-3 rounded-2xl box-border
      fixed bottom-0 right-0 m-3
      transition ease-out duration-1000
      ${open? "opacity-100 translate-y-0 pointer-events-auto":"translate-y-2 opacity-0 pointer-events-none"}
       select-none
      flex justify-between shadow-2xl
      `}

       onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laboriosam, quo?
        </div>
        <div className="
        pointer-events-auto cursor-pointer
        active:scale-90 transition duration-100 ease-out
        hover:scale-105
        "
        onClick={()=>setOpen(false)}
        >
          ❌
        </div>
        
      </div>
      <button className="
      bg-amber-400
      px-5 py-3 
      rounded-3xl
      m-3
      font-semibold
      box-border
      shadow-[2px_4px_9px_rgba(0,0,0,0.3),_-2px_-4px_9px_#fcfcfc]
      hover:scale-[1.03] 
      active:scale-[1]
      cursor-pointer
      hover:bg-amber-500
      active:shadow-[2px_4px_9px_rgba(0,0,0,0.2),_-2px_-4px_9px_rgba(250,250,250,1)]
      hover:shadow-[2px_4px_9px_rgba(0,0,0,0.4),_-2px_-4px_9px_rgba(250,250,250,1)]
      transition duration-150 ease-in-out
      active:translate-y-0.5
      select-none
      "
        onClick={handle}
      >Yippie</button>
    </>
  )
}

export default App
