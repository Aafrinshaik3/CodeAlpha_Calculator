const display = document.getElementById("display");
const historyList = document.getElementById("history");

function appendValue(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function deleteLast(){
    display.value = display.value.slice(0,-1);
}

function calculate(){

    try{

        let expression = display.value;
        let result = eval(expression);

        const historyItem = document.createElement("li");
        historyItem.textContent = `${expression} = ${result}`;
        historyList.prepend(historyItem);

        display.value = result;
    }

    catch{
        display.value = "Error";
    }
}

function square(){
    try{
        display.value = eval(display.value) ** 2;
    }
    catch{
        display.value = "Error";
    }
}

function sqrt(){
    try{
        display.value = Math.sqrt(eval(display.value));
    }
    catch{
        display.value = "Error";
    }
}

document.addEventListener("keydown",(event)=>{

    const key = event.key;

    if(!isNaN(key) || "+-*/.%()".includes(key)){
        appendValue(key);
    }

    else if(key==="Enter"){
        calculate();
    }

    else if(key==="Backspace"){
        deleteLast();
    }

    else if(key==="Escape"){
        clearDisplay();
    }
});

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeToggle.textContent="☀️";
    }else{
        themeToggle.textContent="🌙";
    }
});

function updateClock(){

    const now = new Date();

    const time = now.toLocaleTimeString();

    document.getElementById("clock").innerText = time;
}

setInterval(updateClock,1000);
updateClock();