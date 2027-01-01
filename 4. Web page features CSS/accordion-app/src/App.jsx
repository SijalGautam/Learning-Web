import { useState, useRef, useLayoutEffect } from "react"

// className={`${open ? `h-[${height.current}px]` : "h-0"}`} this works as per chatgpt ts was what i originally wanted to do

// const h = open ? height.current : 0
//<div className={`h-[${h}px] bg-red-500`}></div>




function App() {

  const [open, setOpen] = useState(false)
  const contentRef = useRef(null)
  const height = useRef(0)
  

  useLayoutEffect(
    ()=>{
      if (open && !contentRef.current) return

   height.current = contentRef.current.scrollHeight
  console.log(height.current)
    }
      
    ,[open]
  )

  function handle() {
    setOpen(o=>!o)
  }
  console.log(open)

  return (
    <>
    <div className="
    ">
      <div className={` 
       w-140  mx-auto  my-3 overflow-hidden
      
    
       `}
      
      >
        <div className={`flex justify-between items-center
        bg-emerald-800 p-3  mb-0.5 box-border
        cursor-pointer select-none 
         ${open? "rounded-t-md":"rounded-md"}
          hover:bg-emerald-900
          active:bg-emerald-800
          transition duration-300 ease-out origin-center
         `}
         onClick={handle}>
          <div>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi voluptatibus quis eveniet natus voluptates! Sed, repudiandae hic! Laborum veniam quia eius ullam! Amet, quam harum?
          </div>
          <div> {open?"🔼":"🔽"}</div>
        </div>
        <div
        style={{height: open? height.current:0}}
        className={`
         bg-emerald-600  rounded-b-md relative -z-10
          ${open? ` opacity-100 ease-out` :`opacity-100 ease-in`} 
          overflow-hidden 
          transition-[h, opacity] duration-700
          box-border
         origin-top
         
        `}
        
        >
          <div ref={contentRef} className={`p-3`
          }
          
          >
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Qui placeat dignissimos optio sapiente neque voluptatum, iure veniam iusto eos harum velit dolorum voluptatibus maxime! Eos dicta suscipit animi delectus repudiandae dignissimos! Expedita dolorem excepturi quisquam tempora nihil. Vel veritatis maxime nostrum quaerat nihil vero fugit reprehenderit in, temporibus facilis architecto obcaecati officiis ipsum ipsam dolores laboriosam, ab atque? Obcaecati, molestiae.</p>
        <p>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Delectus architecto explicabo dolorum unde dolores animi modi aliquid obcaecati, nisi debitis soluta rerum, aut labore eveniet incidunt a quidem alias facere quis? Eos sapiente facere rerum, ut velit veritatis eligendi, quisquam voluptate cumque odio, vel minus officia. Perspiciatis vel in inventore.
        </p>
          </div>
          
        
        </div>
      </div>
      </div>
      
    
    </>
  )
}

export default App
