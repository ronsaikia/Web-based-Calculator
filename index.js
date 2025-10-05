const display = document.querySelector('#display');
const chironBtn = document.querySelector('.chiron');

function appendToDisplay(input){
    display.value += input;
}



function clearDisplay(){
    display.value = "";
}


function calculate(){
    display.value = eval(display.value);
}

chironBtn.addEventListener("click",() => {
    window.location.href = "https://linktr.ee/_chironnnn_";
});