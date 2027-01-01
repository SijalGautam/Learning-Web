
function add() {
    console.log("Title: ");
    let title = prompt("Enter title:");
    console.log("Cname: ");
    let cname = prompt("Enter channel name:");
    console.log("Views: ");
    let views = prompt("Enter views:");
    console.log("Time: ");
    let time = prompt("Enter time (months):");
    console.log("Timer: ");
    let timer = prompt("Enter timer:");

    let html = `<div class="container">
        <div class="thumbnail">
            
            <img src="thumb.jpg" alt="img not found" class="image">
       
            <div class="timer">
                <b> ${timer} </b>
            </div>
        </div>
        <div class="title">
            <div class="head">

                <h2>
                    ${title}
                </h2>
            </div>
            <div class="cname">
                <b>${cname}</b>
            </div>
            <div class="bottom">
                <div class="views">

                    <b>${views} views</b>
                </div>
                <div class="time">
                   <b> ${time} months </b>
                </div>
            </div>

        </div>
    </div>`
    let card = document.querySelector("body");
   
    card.innerHTML = card.innerHTML + html;
    let btn = document.querySelector(".btn");
    btn.addEventListener("click", add);
}

 let btn = document.querySelector(".btn");
btn.addEventListener("click", add);


