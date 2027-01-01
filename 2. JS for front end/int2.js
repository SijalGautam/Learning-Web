function main() {

    let container = document.querySelector(".container p"); // Select the paragraph inside the container
    container.textContent = ""; // Clear existing content

    for (let i = 5; i >= 0; i--) {
        
        setTimeout(() => {
            container.textContent = i;
        }, 1000*(5-i) ); // This is the real deal here, forget that 5-i and you will get 0-5 instead of 5-0
    }
}

let btn = document.querySelector(".btn");
btn.addEventListener("click", main);

