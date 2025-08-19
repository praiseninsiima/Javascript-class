/*
primitive data types hold single values
Datatypes
1.Strings/Text
2.numbers
   integers
   big integer
   decimals
3.boolean
true/false

4.ubndefined
5.null (something = 0)
    let x=null
6.symbol
  unigueness

  */8
 let productName= "timber"//strings we out them in Quotes
 let productcost= 3500
 let transportIsNeeded =true
 let tableColor
 let discount=null
console.log(productcost*2)
 /*
 Non primitive Data type
 1.Array
        is a list off items
        is a list off item
        [numbers]
        [w,4,2,0]
        [strings]
        ["sofa" ,"table"]
    let productilist-["sofa","table","cupboard"]
    2.object
      In JavaScript everything is an object
     productDescription{
      name:"sofa"
      price:2000
      color:"blue"
      }
    3.Date
    4.Function

    */
   
   let productList=["sofa","table","cupboard"];
   console.log(productList);

   let diningTableObject = {
    productNameTwo: "Dining Table",
   quantity: 2,
   price :350,
    totalCost: quantity * price,
   };

   
   console.log(totalCost);
   let paymentType= "cash";
   const VAT=0.05;
   const PI = 3.14;