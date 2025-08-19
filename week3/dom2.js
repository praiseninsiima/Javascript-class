//what are events? Is a triggered action by a user or browser which can result into signals,notifications etc.

//key words used in events
//1.Events listening:Click-(Always watching /listening to an event)
//2. Event handling : Is that event that happens after listening.

//
// let button= document.getElementById("click");    //this line is used for selecting a button

// button.addEventListener( "click",()=> //this line is for adding a function to the button
//       window. alert("you have clicked a button")
// );

// let price = document. getElementById("price").value;
// let quantity =document.getElementById("gty").value;
// let total =document.getElementById("total");
// let:calcBtn =document.getElementById("calcBtn");

// function upodateTotal(){
//     let cost = price *quantity;
//     cost.toLocaleString();
//     total.textContent = 'Total:UGX ${cost}'
//     return;
// ;}

//calcBtn.addEventListener ("click",updateTotal)


// const form= document. getElementById("orderform");
// const furniture =document.getElementById("furniture");
// const customer =document.getElementById("customer");
// const total =document.getElementById("total");
// const calcBtn =document.getElementById("calcBtn");


// function updateTotal(){
//     const price = Number (document. getElementById( " price").value);
//     const qty = Number (document .getElementById ("qty").value);

//     const cost = price * qty;
//         cost.toLocaleString();
//       total.textContent = `Total:UGX ${cost.toLocaleString()}`;}

// //calcBtn.addEventListener ("click",updateTotal);
// qty.addEventListener("input",updateTotal);
// price.addEventListener("input",updateTotal);



const form = document.getElementById("orderform");
const furniture = document.getElementById("furniture");
const customer = document.getElementById("customer");
const total = document.getElementById("total");
const calcBtn = document.getElementById("calcBtn");

const price = document.getElementById("price");
const qty = document.getElementById("qty");

function updateTotal() {
    const cost = Number(price.value) * Number(qty.value);
    total.textContent = `Total: UGX ${cost.toLocaleString()}`;
}

//calcBtn.addEventListener("click", updateTotal);
qty.addEventListener("input", updateTotal);
price.addEventListener("input", updateTotal);













