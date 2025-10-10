let count=0
let countEl=document.getElementById("count")
let saveEl=document.getElementById("save-el")


function increment(){
    count+=1
    countEl.textContent=count
}
function save(){
    let countSave=count+" - "
    saveEl.textContent+=countSave
    count=0
    countEl.textContent=count
}

