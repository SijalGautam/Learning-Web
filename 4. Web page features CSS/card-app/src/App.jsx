import { useState } from 'react'




function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='
    flex items-center justify-center
    bg-neutral-400
    h-dvh w-dvw
    '>
      <div className='
       p-5 m-2 box-border border-neutral-700 rounded-2xl
        w-[300px] h-[450px]

      bg-neutral-50

      flex flex-col gap-4

      shadow-[_2px_2px_17px_5px_rgb(0,0,0,0.6),_-5px_-5px_70px_8px_rgb(250,250,250,0.6)]

      hover:scale-[1.05] group

      hover:shadow-[_6px_8px_9px_10px_rgb(0,0,0,0.3),_-3px_-6px_100px_20px_rgb(250,250,250,0.7)]

      transition duration-200 ease-out
      select-none
      overflow-clip

      
      '>
        <div className='h-[50%] rounded-2xl 
        shadow-[_0px_0px_5px_2px_rgb(0,0,0,0.3)]
         border-neutral-400 overflow-hidden

        group-hover:shadow-[_2px_2px_15px_5px_rgb(0,0,0,0.6),_-2px_-2px_50px_10px_rgb(250,250,250,01)]
        relative
        '>
          <img src="src\assets\cherry.jpg" alt="img"
          className='  min-h-[100%] overflow-hidden 
          group-hover:scale-[1.2]
          transition duration-500 ease-out
          absolute
          '
          />
          <div
          className='absolute inset-0
         bg-[radial-gradient(_circle,_rgb(0,0,0,0),_rgb(0,0,0,0.0),_rgb(0,0,0,0.5))] opacity-0
          group-hover:opacity-100
          transition-opacity duration-500 ease-out
          z-10
          h-full
          w-full
          '
          ></div>

        </div>
        <div
        className='font-bold'
        >
          Ghost of Tsushima
        </div>
        <div>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus possimus dolorum aliquam quae deleniti incidunt quibusdam vitae modi sunt delectus iusto repellat voluptates.
        </div>
      </div>
    </div>
  )
}

export default App
