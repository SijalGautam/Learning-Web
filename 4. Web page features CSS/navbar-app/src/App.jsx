

function App() {

  return (
    <>
     <div className="
     bg-neutral-600
     flex justify-between items-center
     px-6
     h-20
     text-xl
     font-semibold
     select-none
     ">
      <div>
        Logo
      </div>
      <div className="
      flex gap-6
      
      ">
      <a href="#">  <div className="
      relative hover:text-neutral-300 transition duration-100 ease-linear
     group  origin-center  active:text-[#5F9598]
      ">  <div>Home</div> 
       <div className="
      absolute w-full bg-neutral-300 h-1 scale-x-0 left-0 -bottom-2
group-active:bg-[#5F9598] active:duration-100
      group-hover:scale-x-100 transition-transform duration-300 origin-left
      "></div></div>
      
      </a>
      <a href="#">  <div className="
      relative hover:text-neutral-300 transition duration-100 ease-linear
     group origin-center active:text-[#5F9598]
      ">  <div>About</div>
       <div className="
      absolute w-full bg-neutral-300 h-1 scale-x-0 left-0 -bottom-2
group-active:bg-[#5F9598] active:duration-100
      group-hover:scale-x-100 transition-transform duration-300 origin-left
      "></div></div>
      
      </a>
      <a href="#">  <div className="
      relative hover:text-neutral-300 transition duration-100 ease-linear
     group origin-center active:text-[#5F9598]
      ">  <div>Contact</div>
      <div className="
      absolute w-full bg-neutral-300 h-1 scale-x-0 left-0 -bottom-2
group-active:bg-[#5F9598] active:duration-100
      group-hover:scale-x-100 transition-transform duration-300 origin-left
      "></div></div>
      
       </a>
      </div>
     </div>
    </>
  )
}

export default App
