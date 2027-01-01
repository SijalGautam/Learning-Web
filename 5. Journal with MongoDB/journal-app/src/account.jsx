import React, {useState, useEffect} from "react"

function Account() {

    const [todo, setTodo] = useState(false)
        return(
            <div className=" cursor-pointer"
            
            >
                <span onClick={()=>setTodo(!todo)}>
                    Ⓜ️
                </span>
                

                {todo && (
                        <div className=" fixed h-[500px] w-[300px]
                         top-[80px] rounded-xl
                        right-1 bg-gray-200">
                            
                        </div>
                    )
                }

            </div>
        )    
}
export default Account