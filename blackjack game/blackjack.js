let firstCard=10
let secondCard=1

let sum=firstCard+secondCard
let hasblackjack=false
let isAlive=true
if(sum<21){
    console.log("You can continue for new card")
    
} else if(sum===21){
    console.log("wow, you have got blackjack")
    hasblackjack=true
    
} else{
    console.log("oops..!!! you lost")
    isAlive=false
}
console.log(hasblackjack) 
console.log(isAlive)  