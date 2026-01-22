// function getnumber(num){

//     var result=document.getElementById('show');
//     result.value+=num;
// }

// function getresult(){

//     var result=document.getElementById('show');
//     result.value=eval(result.value);
// }

// function clearresult(){

//     result=document.getElementById('show');
//     result.value=" ";
// }


function toggleTheme(){
    let calc = document.getElementById("calculator");
    calc.classList.toggle("light");
}


let screen = document.getElementById("show");

function getnumber(val){
    screen.value += val;
}

function clearresult(){
    screen.value = "";
}

function getresult(){
    let exp = screen.value;

    try{
        // Empty input
        if(exp.trim() === ""){
            screen.value = "undefined";
            return;
        }

        // Only operator entered
        if(/^[+\-*/]+$/.test(exp)){
            screen.value = "undefined";
            return;
        }

        // Replace X with *
        exp = exp.replace(/X/g, "*");

        let result = eval(exp);

        // Invalid result (NaN or Infinity)
        if(result === Infinity || isNaN(result)){
            screen.value = "undefined";
        }else{
            screen.value = result;
        }

    }catch{
        screen.value = "undefined";
    }
}






const backBtn = document.getElementById("backspaceBtn");
// const screen = document.getElementById("show");

let clearTimer = null;
let isLongPress = false;

// Short press: backspace
function handleBackspace() {
    if(isLongPress) return;
    screen.value = screen.value.slice(0, -1);
}

// Long press: clear
function startClear() {
    isLongPress = false;
    clearTimer = setTimeout(() => {
        screen.value = "";
        isLongPress = true;
    }, 700);
}

function stopClear() {
    clearTimeout(clearTimer);
}

// ===== DESKTOP =====
backBtn.addEventListener("mousedown", startClear);
backBtn.addEventListener("mouseup", stopClear);
backBtn.addEventListener("mouseleave", stopClear);
backBtn.addEventListener("click", handleBackspace);

// ===== MOBILE =====
backBtn.addEventListener("touchstart", e => {
    startClear(); // short press works
});
backBtn.addEventListener("touchend", e => {
    stopClear();
    if(!isLongPress) handleBackspace(); // short press
});
backBtn.addEventListener("touchcancel", stopClear);
