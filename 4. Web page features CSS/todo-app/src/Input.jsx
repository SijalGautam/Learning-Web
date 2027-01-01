import Button from "./button.jsx"
function Input({Update, Submit, text, Reverse}) {

    return (

        <>
            <form
            className="flex flex-col m-3 absolute bottom-0 items-center w-full"
            onSubmit={(e)=>e.preventDefault()}
            >
                <textarea type="text"
                    className="mb-2 bg-slate-400 rounded-md p-2 w-[80dvw] h-20"
                value={text}
                onChange={Update}
                ></textarea>
                <Button Submit={Submit} Reverse="Submit"></Button>
                <Button Submit={Reverse} Reverse="Reverse"></Button>
            </form>
        </>
    )
}
export default Input