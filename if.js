// var money = 1000;
// if (money >= 1500){
//     console.log("I will buy a new phone");      
// }
// else if(money <=1000){
//     console.log("I will buy a used phone");
// }
// else{
//     console.log("i will buy nothi9ng");
// }

var price = 2000;
if (price >= 5000){
    var discount = price * 10/100;
    var payAmount = price - discount;
    console.log("I have to pay: ",  payAmount);
}

else if(price <5000 && price >=4000){
    var discount = price * 5/100;
    var payAmount = price - discount;
    console.log("I have to pay: ",  payAmount);
}
else if(price <4000 && price >=3000){
    var discount = price * 3/100;
    var payAmount = price - discount;
    console.log("I have to pay: ",  payAmount);
}
else{
    console.log("No discount. I have to pay: ", price);
}