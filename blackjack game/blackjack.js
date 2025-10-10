let firstCard=10
let secondCard=12

let sum=firstCard+secondCard
if(sum<21){
    console.log("You can continue for new card")
} else if(sum===21){
    console.log("wow, you have got blackjack")
} else{
    console.log("oops..!!! you lost")
}