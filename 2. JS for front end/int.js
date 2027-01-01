// function main() {
//     let a = prompt("What do you want to display?");
//     if (a === null) { // Handle case where user cancels prompt

//         return;
//     }

//     let container = document.querySelector(".container p"); // Select the paragraph inside the container
//     container.textContent = ""; // Clear existing content

//     for (let i = 0; i < a.length; i++) {
//         // Simulate typing by adding characters one by one
//         setTimeout(() => {
//             container.textContent += a[i];
//         }, 100*i ); // Adjust delay as needed for typing effect
//     }
// }

// let btn = document.querySelector(".btn");
// btn.addEventListener("click", main);

//this is one i could not figure out myself.

function main() {
    let a = prompt("What do you want to display?");
    if (a === null) { // Handle case where user cancels prompt

        return;
    }

    let container = document.querySelector(".container p"); // Select the paragraph inside the container
    container.textContent = ""; // Clear existing content

    let i = 0;

    function int() {
        container.textContent += a[i];
        i++;
        if (i == a.length) {
            clearInterval(interval);
        }
    }
    let interval= setInterval(int, 100); // Adjust delay as needed for typing effect
}

// for (let i = 0; i < a.length; i++) {
//     // Simulate typing by adding characters one by one



let btn = document.querySelector(".btn");
btn.addEventListener("click", main);