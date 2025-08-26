//model a phone object

//We model a phone object with properties like, color, size, type

//with methods : take picture, play music, ring

// create two phone objects, sumsung and iphone

//display the properties of the phone objects

//call the different methods of the phone object









// 2 - model a user object

//We model a phone object with properties like, email, username, gender

//with methods : login, logout

// create two user objects, Bob and Alice

//display the properties of the user objects

//call the different methods of the user object





// // person 1 question 2

// let Bob = {

//     email: "bob@gmail.com",

//     username: "bob1",

//     gender: "male",

//     login: function(){

//         return this.username + " Has logged in!";

//     },

//     logout: function(){

//         return this.username + " Has logged out!";

//     }

// }

// console.log(Bob.login());

// console.log(Bob.login());





// // person 2 question 2

// let Alice = {

//   email: "alice@gmail.com",

//   username: "alice1",

//   gender: "male",

//   login: function () {

//     return this.username + " Has logged in!";

//   },

//   logout: function () {

//     return this.username + " Has logged out!";

//   },

// };

// console.log(Alice.login());

// console.log(Alice.login());





// let dottie = createBed("12m","castle","1stclass","new")

// let modernL = createBed("2ndclass","spongy","12m","current")

// let piper = createBed("3m","rolling","3rdclass","old")

// console.log(dottie);

// console.log(modernL);

// console.log(piper);



// let userone = createUser( "joan@gmail.com", "female")

// console.log(userone.login());

// console.log(userone.logOut());

// console.log(user)



let Joan = {

  email:"joan@gmail.com",

  username:"joan",

  gender: "female",

  login:function (){

    return this. username + "Has logged in!";

  },

  logout: function(){

    return this. username + "Has logged out!"

  }

}





//find out the differences between function declarations and function expressions

// Definition: A function defined using the function keyword followed by a name, parameters, and a body. It is a standalone statement.

// Hoisting: Function declarations are fully hoisted, meaning the entire function (name and body) is available before its definition in the code. You can call the function before it’s declared.



// Definition: A function assigned to a variable or used as an expression. The function can be anonymous (no name) or named.

// Hoisting: Only the variable declaration is hoisted, not the function assignment. You cannot call the function before its assignment.





// what are the limitations of using function expressions over function declarations



console.log(declareFunc()); // Output: "I am a function declaration"

function decFunlarec() {

    return "I am a function declaration";}



    console.log(expressFunc); // Output: undefined (var) or ReferenceError (let/const)

var expressFunc = function() {

    return "I am a function expression"}

// advantages of using function expressions over function declarations

console.log(declFunc()); // Works: "Hello"

function declFunc() { return "hello"}





console.log(exprFunc); // undefined

var exprFunc = function() {

   return "Hello";}