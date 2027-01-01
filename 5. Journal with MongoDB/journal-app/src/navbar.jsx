import React from "react";
import Todo from "./todo.jsx"
import Account from './account.jsx'

function Navbar() {
  return (
    <div className=" bg-red-400 m-0 min-h-20 rounded-b-md flex justify-between p-[15px] items-center">
       <div className="flex gap-3">
        <Todo/>
        <div>Journal</div>
       </div>
       <div className="flex gap-7">
        <div>🔍</div>
        <div>🌙 ☀️</div>
        <Account/>
       </div>
    </div>
  )
}

export default Navbar;