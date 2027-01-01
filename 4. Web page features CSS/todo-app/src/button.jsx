function Button({Submit, Reverse}){
    return(

         <button className="
      bg-amber-400
      px-5 py-3 
      rounded-3xl
      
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
      
        onClick={Submit}
      >{Reverse}</button>
    )
}
export default Button