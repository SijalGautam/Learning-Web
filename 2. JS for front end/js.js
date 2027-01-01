let a = Math.random();

console.log(a);

if (a < 0.3) {
    let green = document.querySelectorAll(".box");
    green.forEach(e => {
        e.style.backgroundColor = "green"
    })
} else if (a <= 0.6 && a >= 0.3) {
    let green = document.querySelectorAll(".box");
    green.forEach(e => {
        e.style.backgroundColor = "cyan"
    })
} else {
    let green = document.querySelectorAll(".box");
    green.forEach(e => {
        e.style.backgroundColor = "red"
    })
}


