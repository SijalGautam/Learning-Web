let a = document.querySelector("#parent");
let b = document.querySelector("#child");

a.addEventListener("click", ()=>{
    alert("parent clicked");
})
b.addEventListener("click", (Event)=>{
    alert("child clicked");
    Event.stopPropagation();
})
