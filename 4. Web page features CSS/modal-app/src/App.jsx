import {  useEffect, useRef, useState} from 'react'
import Button from "./button.jsx"

function App() {
  const [open, setOpen] = useState(false)
  const scrollYRef = useRef(0)


// const [open, setOpen] = useState(false)
//   const scrollRef = useRef(0) // stores scroll position

//   const openModal = () => {
//     scrollRef.current = window.scrollY // save current scroll
//     setOpen(true)
//   }

//   const closeModal = () => setOpen(false)

//   // restore scroll when modal closes
//   useEffect(() => {
//     if (!open) {
//       window.scrollTo(scrollRef.current, scrollRef.current)
//     }
//   }, [open])
// the other one is used by big companies and this one is just a simlpe version. its really simple




   function openModal() {
    scrollYRef.current = window.scrollY
  setOpen(true)
  console.log(open)
  
}

function closeModal() {
  setOpen(false)
  console.log(open)
}

  useEffect(() => {
    if (open) {
      document.body.style.position = "fixed"
      document.body.style.top = `-${scrollYRef.current}px`
      document.body.style.width = "100%"
    } else {
      const y = Math.abs(parseInt(document.body.style.top || "0", 10))
      document.body.style.position = ""
      document.body.style.top = ""
      document.body.style.width = ""
      window.scrollTo(0, y)
    }
  }, [open])

   

  return (
    <> 
      <div className={`relative h-full w-full 
      ${open? "overflow-hidden":""}
      `}
       > {/*main box */}




        <div className={`
        h-full w-full
        absolute overflow-hidden  
       
        ${
          open? " backdrop-blur-xs opacity-100 z-20":"-z-100 opacity-0 pointer-events-none"
        }
        
        `}

        onClick={closeModal}
        > {/*backdrop */}




          
        </div>


        <div className={ `
        h-150 w-120 bg-amber-200
        fixed inset-0 m-auto 
        rounded-3xl 
        transition duration-300 ease-out
        ${open? "z-100 scale-100 opacity-100":"opacity-0 scale-90 pointer-events-none"}
       ` }
      
       >  {/*modal */}




        </div>  
        <div>
          <Button handle={openModal}> </Button>
        </div>
        <div>
          <Button handle={openModal}> </Button>
        </div>
        <div>
          <Button handle={openModal}> </Button>
        </div>
        <div>
          <Button handle={openModal}> </Button>
        </div>
        <div>
          <Button handle={openModal}> </Button>
        </div>
        <div>
          <Button handle={openModal}> </Button>
        </div>
        <div>
          <Button handle={openModal}> </Button>
        </div>
        <div>
          <Button handle={openModal}> </Button>
        </div>
        <div>
          <Button handle={openModal}> </Button>
        </div>
        <div>
          <Button handle={openModal}> </Button>
        </div>
        <div>
          <Button handle={openModal}> </Button>
        </div>
        <div>
          <Button handle={openModal}> </Button>
        </div>
        <div>
          <Button handle={openModal}> </Button>
        </div>
        <div>
          <Button handle={openModal}> </Button>
        </div>
        <div>
          <Button handle={openModal}> </Button>
        </div>
        <div>
          <Button handle={openModal}> </Button>
        </div>
        <div>
          <Button handle={openModal}> </Button>
        </div>
        <div>
          <Button handle={openModal}> </Button>
        </div>
        <div>
          <Button handle={openModal}> </Button>
        </div>
        <div>
          <Button handle={openModal}> </Button>
        </div>
        <div>
          <Button handle={openModal}> </Button>
        </div>
        <div>
          <Button handle={openModal}> </Button>
        </div>
              
      </div>
    </>
  )
}

export default App
