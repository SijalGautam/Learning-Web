let button = document.querySelector(".btn");
let ul = document.querySelector(".ul");
let li = document.querySelector(".li");



button.addEventListener("click", ()=>{
   ul.innerHTML =ul.innerHTML + li.outerHTML;
    console.log("clicked");
})

