function b(){
    document.getElementById("a").innerHTML="i have graduated";
}
function add(){
    let number1 = parseInt(document.getElementById("number1").value);
    let number2 = parseInt(document.getElementById("number2").value);
    let result = number1+number2;
    document.getElementById("result").textContent=`${number1}+ ${number2}=${result}`;
}
function multi(){
    let number3 = parseInt(document.getElementById("number3").value);
    let number4 = parseInt(document.getElementById("number4").value);
    let result1 = number3*number4;
    document.getElementById("result1").textContent=`${number3}* ${number4}=${result1}`;
}
function divide(){
    let number5 = parseInt(document.getElementById("number5").value);
    let number6 = parseInt(document.getElementById("number6").value);
    let result2 = number5/number6;
    document.getElementById("result2").textContent=`${number5}/ ${number6}=${result2}`;
}
function table(){
    