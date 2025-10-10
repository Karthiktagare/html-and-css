let num1=8
let num2=2
let result
document.getElementById("num1").textContent=num1
document.getElementById("num2").textContent=num2
sumEl=document.getElementById("sum-el")
function addNum(){
    result=num1+num2
    sumEl.textContent="sum: "+result
}
function subNum(){
    result=num1-num2
    sumEl.textContent="sum: "+result
}
function multiplyNum(){
    result=num1*num2
    sumEl.textContent="sum: "+result
}
function divideNum(){
    result=num1/num2
    
    sumEl.textContent="sum: "+result
}
sumEle=document.getElementById("sum-el").textContent
console.log(sumEle)