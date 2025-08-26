// increment and decrement operators
let x =5; x ++;
let y = 4; y --;
console.log(x);
console.log (y);

let stockquantity =2000; stockquantity--;//or//ASSIGNMENT OPERATORS
//let stockqty =stockqty-2 
//stockqty -= 2
console.log`(stock left is ${stockquantity})`

let productsold =0;
 productsold ++;
let message =products sold are`${productsold}`
console.log(message) 

// function recordproducts(){
//  productsold ++;
// let message =products sold are${productsold}
// console.log(message) 
// }

let stock=5;
if (stock >0){
    console.log("product is avaiable")
}
else{
    console.log("out of stock")
}
//ASSIGNMENT OPERATOR
let stockpercentage=100;
stockpercentage -=4;
//stock%=stock%-4
console.log(stockpercentage)

//COMPARISON OPERATORS
// these compare two values and return a boolean(true or false)
// used in condition statements
let birthyear = 2005;
if(2004 <= 2005){
    console.log("she can go out")
}
let mother = 50;
let father = 40;
if(50>40){
    console.log("daddy needs to eat food")
}
//when used alone
let keilar =20;
let kelesy = 17;
console.log(20>=17)
let kato =8;
let babirye = 7;
console.log(8<=7)
let num1="3"
let num2=3
console.log("3"===3)

//logical operators
let s =20;
let z= 17;
console.log(s>=10 && z<20)

let hasTicket = false;
let isVIP = true;

if (hasTicket || isVIP) {
    console.log("You can watch the concert.");
} else {
    console.log("You cannot enter.");
}