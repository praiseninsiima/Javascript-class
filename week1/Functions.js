// function functionName(parameter){
//     //write any code here
//     //return
//     //console.log
// }
// functionName(arguement);

function addTwoNumbers(){
    let x = 17;
    let y = 29;
    let sum = x + y;
    console.log(sum)
}
addTwoNumbers() //codeis for calling the function above to give output


function addTwoNumbers(){
    let x = 17;
    let y = 29;
    let sum = x + y;
    return sum;
}
console.log(addTwoNumbers())
function addTwoNumbers (x, y){ // method is more powerful because the number is not permanent ,you can put as many and different numbers as you want
let sum = x + y;
//console.log (sum)
return sum;
}
console.log(addTwoNumbers(48, 15));
console.log(addTwoNumbers(66, 65));
console.log(addTwoNumbers(98, 76));
console.log(addTwoNumbers(43, 86));

//write a function to square any number

function calculateTotalCost(quantity ,unitPrice) {
    const transport =5000
    let subTotalCost =quantity *  unitPrice 
    let total = subTotalCost + transportFee
     return total
}
console.log(calculateTotalCost(2,3500000));

let total = subTotalCost+transportFee
return total

console.log(calculateTotalCost(2,5000000));


let totalBeforeVat =calculateTotalCost(2,5000000)

function calculatePriceAfterTax(total){
    constvat = 0.18
    letvatfee = total * Vat
    let priceAfterTax = total -vatFee
    return {priceAfterTax , vatFee}
}
console.log(calculatePriceAfterTax(totalBeforeVat))

//Functions with strings

function printfullName(){
let firstName ="Praise";
let LastName ="Ninsiima";
letspace = " "
let fullName = firstName + space + LastName
return fullName
}

console.log(printfullName())

//Functions with arrays
let actions =[
function greet (){
    console.log('hello')
},
function calculate(){
    console.log(1 + 1)
},
function thankYou(){
    console.log('thank you for using our system')
}
]

actions[0]();
actions[1]();
actions[2]();
console.log(actions)

let unitPrice
let quantity
let address
let productName
let transportFee
let vatFee
let paymentMethod
let calculateSubTotal
let calculateUnitPrice


let order =  {
    unitPrice :5000000,
    quantity:2,
    calculateSubTotal :function(){
        return this.unitPrice * this.quantity
    }
}
order.unitPrice
order.quantityorder.calculateSubTotal()

let car ={
    name:"rangerover",
    weight:1000,
    start: function(){
        return 'vroom'
    }
}

car.name
car.weight
car.start()

console.log(car.name + car.weight)