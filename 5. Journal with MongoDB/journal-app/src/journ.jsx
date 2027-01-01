import React from "react";
import Quest from "./quest.jsx"
import { useForm, FormProvider } from "react-hook-form"



const currentDate = new Date();

const year = currentDate.getFullYear();
const month = String(currentDate.getMonth() + 1).padStart(2, "0");
const day = String(currentDate.getDate()).padStart(2, "0");

function Journ() {

  const methods = useForm()
  const { handleSubmit, formState } = methods
  const { isSubmitting } = formState


  const onSubmit = async (data) => {

    const hasContent = Object.values(data)
    .some(v => v.trim().length > 0);

  if (!hasContent) {
    
  }
  else{
    
  const url = "http://localhost:3000";
  try {
    const response = await fetch(url, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(data)
  // …
});
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.text();
    console.log(result);
  } catch (error) {
    console.error(error.message);
  
}
console.log(data)
  }
    
  

    localStorage.removeItem("journ1")
    localStorage.removeItem("journ2")
    localStorage.removeItem("journ3")

    methods.reset()
   

  }

  return (
    <div className="mt-1 p-1 h-screen rounded-md bg-red-200 flex flex-col gap-6 pt-8">
      <div className="flex justify-center" >🗓️Today
      </div>
      <hr />
      <div className="m-1">Date: {year}-{month}-{day}</div>

      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Quest
            question="1. What did I feel most strongly today? "

            details={
              `•	What moment or thought stuck with me today?
          •	Was there something that made me really happy, angry, anxious, proud, or even just thoughtful?
          •	If I could replay one moment from today—good or bad—what would it be, and how did it make me feel?`}

            storageKey="journ1"

            name="q1"


          />

          <Quest question="2. What did I learn today, even if it was small? "

            storageKey="journ2"

            name="q2"

          />

          <Quest question="3. What would I do differently if I had today again? "

            storageKey="journ3"

            name="q3"

          />

          <button
            type="submit" disabled={isSubmitting}
            className=" bg-red-400 p-2 rounded-2xl cursor-pointer">
            {isSubmitting ? "Saving" : "Save"} </button>

        </form>
      </FormProvider>



    </div>


  )
}

export default Journ;




