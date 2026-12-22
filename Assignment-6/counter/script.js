
let counter = 0;

let count = document.getElementById("count");

let increment = document.getElementById("increment");

let decrement = document.getElementById("decrement");

let reset = document.getElementById("reset");


function displayCounter() {

    count.innerText = counter;

    if (counter > 0) {
        count.style.color = "green";
    }
    else if (counter < 0) {
        count.style.color = "red";
    }
    else {
        count.style.color = "black";
    }

}


increment.addEventListener("click", function() {

    counter++;

    displayCounter();

});


decrement.addEventListener("click", function() {

    counter--;

    displayCounter();

});


reset.addEventListener("click", function() {

    counter = 0;

    displayCounter();

});
