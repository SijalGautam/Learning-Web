import React, { useState, useEffect } from "react"

function Todo() {

    const [todo, setTodo] = useState(false)
    return (
        <div className=" cursor-pointer"

        >
            <span onClick={() => setTodo(!todo)}>
                {todo ? "❌" : "🪧"}
            </span>

            {todo && (
                <div
                    className=" fixed h-[600px] w-[300px]
                         top-[80px] rounded-md 
                         left-1 bg-[#e64444]
                         shadow-2xs">

                </div>
            )
            }

        </div>
    )
}
export default Todo
