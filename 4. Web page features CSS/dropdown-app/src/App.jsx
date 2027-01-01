import { useState } from "react"

function App() {

  const [toggle, setToggle] = useState(false)

  function handleClick() {
    //  setToggle(prev=>!prev)
    //     console.log(toggle) i cant do this cuz states are async so i might get wrong answer like this
    // instead
    setToggle(prev => {
      console.log(!prev)
      return !prev
    })

  }


  return (
    <>
      <div className="
      
      max-w-fit m-2   relative select-none
      ">


        <div className="
        flex justify-between gap-4 p-2 bg-neutral-400
        cursor-pointer hover:bg-neutral-500 
        transition duration-100 ease-in
        active:bg-neutral-400 active:origin-center active:duration-75
        active:ease-out 
        rounded-md shadow-md
        " onClick={handleClick}
        >
          <span>DropDown</span> <span>{toggle ? "🔽" : "🔼"}</span>
        </div>



        <div className={`transition duration-300 ease-out
       p-0 bg-neutral-200 rounded-md shadow-md
       ${toggle ? "-translate-y-2 opacity-0 pointer-events-none" :
            "translate-y-0 opacity-100"} 
      absolute w-full top-full mt-1 -z-1
        `}>
          <div className="
      border-b p-2 cursor-pointer hover:bg-neutral-300 
        transition duration-100 ease-in
        active:bg-neutral-200 active:origin-center active:duration-75
        active:ease-out">Item1</div>
          <div className="
      border-b p-2 cursor-pointer hover:bg-neutral-300 
        transition duration-100 ease-in
        active:bg-neutral-200 active:origin-center active:duration-75
        active:ease-out">Item2</div>
          <div className="
       p-2 cursor-pointer hover:bg-neutral-300 
        transition duration-100 ease-in
        active:bg-neutral-200 active:origin-center active:duration-75
        active:ease-out">Item3</div>
        </div>
      </div>
    </>
  )
}

export default App
