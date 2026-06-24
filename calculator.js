let display = document.getElementById("display");

function append(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function calculate(){
    try{
        display.value = eval(display.value);
    }
    catch{
        display.value = "Error";
    }
}

function square(){
    display.value = Math.pow(Number(display.value),2);
}

function cube(){
    display.value = Math.pow(Number(display.value),3);
}