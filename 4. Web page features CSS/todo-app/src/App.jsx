
import Input from "./Input.jsx"
import { useState, useEffect } from "react"


function App() {
  const [todo, setTodo] = useState(() => {
  const saved = localStorage.getItem("key");
  return saved ? JSON.parse(saved) : [];
})


      useEffect(
        () => { 
            if (todo!== undefined && todo!==null) {
                localStorage.setItem("key", JSON.stringify(todo))
            }
        }
        , [todo]
    )



  const [text, setText] = useState("")

  //updater funtion
  function Update(event) {
    setText(event.target.value)
  }

  //add function
  function Submit(event) {
    if (text.trim()) {
      setTodo(prev =>
      [{ id: Date.now(), data: text }, ...prev]
    )
    setText("")
    console.log(event)
    }
    
  }

  //remove function

  function Remove(id) {
    setTodo(prev => {
      const newTodo = [...prev]
      return newTodo.filter((x) => x.id !== id)
    })
  }

  //moveUp
  function MoveUp(id) {
    setTodo(prev => {
      const newTodo = [...prev];
      const index = newTodo.findIndex(x => x.id === id);

      if (index <= 0) return newTodo; // already at top

      // swap
      [newTodo[index], newTodo[index - 1]] = [newTodo[index - 1], newTodo[index]];

      return newTodo;
    });
  }

//move down function
  function MoveDown(id) {
    setTodo(prev => {
      const newTodo = [...prev];
      const index = newTodo.findIndex(x => x.id === id);
      const length = newTodo.length-1

      if (index >= length) return newTodo; // already at top

      // swap
      [newTodo[index], newTodo[index + 1]] = [newTodo[index + 1], newTodo[index]];

      return newTodo;
    });
  }

//reverse function
function Reverse(){
  setTodo(prev=>{
    const newTodo= [...prev]
    return newTodo.reverse()
  })
}

  return (
    <>
      {/* renderer */}
      
        {
          todo.map((x) => (
            <div key={x.id}
              className="flex justify-between bg-emerald-900 mx-3 my-2 p-3
            rounded-2xl text-2xl text-amber-50 select-none
            
            "
            >
              <div>
                {x.data}
              </div>
              <div className="
              flex gap-5
              ">
                <button className="
                hover:scale-110 active:scale-95 cursor-pointer
                "
                  onClick={() => MoveUp(x.id)}
                >🔼</button>
                <button className="
                hover:scale-110 active:scale-95 cursor-pointer
                "
                  onClick={()=>MoveDown(x.id)}
                >🔽</button>
                <button className="
                hover:scale-110 active:scale-95 cursor-pointer
                "
                  onClick={() => Remove(x.id)}
                >❌</button>
              </div>

            </div>
          ))
        }
      

      {/* add  */}


      <Input Update={Update} Submit={Submit} Reverse={Reverse} text={text}></Input>



    </>
  )
}

export default App
