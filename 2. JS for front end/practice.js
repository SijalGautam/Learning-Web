console.log('Hello world')

let button = document.querySelector(".btn");

console.log("Hello");
let x = 0;   

button.addEventListener("click", ()=>{
x++;
    let a = document.querySelector(".container");
    console.log(a);
    console.log("clicked");
    a.innerText = `Button clicked ${x} times`;
}
);