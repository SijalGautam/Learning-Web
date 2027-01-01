console.log("Hello")
let button = document.querySelector(".btn");

function change(){

    let a = document.querySelector(".container");

    console.log("clicked");
    
    let hasClass = a.classList.toggle("change")
    if(!hasClass){
        
        a.innerText = "This is changed";
        button.innerText = "revert";
    } else{
        a.innerText = "This is to be changed"
        button.innerText = "change";
    }
}
    
button.addEventListener("click", change);