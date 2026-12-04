// types of data type
// 01. primitive data -is most  basic type of js
// 1. store the single value
//  2. immutable data (cannot change the value )
//  3.are stored by the value (a copy is create when assign to the another value )

//example- string , number , bigint , boolean , null , unifiend , symbol


// 2. nonprimitive data-it store collections of  complex data

// 1. mutable data (data can be add )
// 2. object -data can be store in object form .
// example- let person={
// name : siddhant
// class: bca
//}

// array - it can store elements same data type .
// example - let colour - ["red", "blue" ]
// colour.push("green")
// index - it can used to path of element and count of element in array .


// 3. fuction- block of code in write {}.
// function krish(){
//console.log("hello krish")
//}


"use strict"; // use strict - it used to check comman programing mistake and it can change to them in error .
//alert(3+3) alert - those keyword is used to alert error formmation for browser,

console.log("siddhant");
console.log(3 + 3);

let name = "soddhant ";
let age = 13;
let islogged = false;

// number =>2 to power 53
//bigint
//string=>
//bolean=>true or false
//null =standlone value
//undefined=>
//symbol=> unique
// then full code name = premitive data type

//object
// typeof - is used identify the variable type . 
console.log(typeof null);
console.log(typeof undefined);

// true=1 or false=0
//""=>false


// stack-it is data structure used for principal LIFO .
// call stack - it can be used to the execution of function form them .
//  (primitive data )
// heap(non - primitive data )- 
let myyotubename = "siddhant@!23"
let myname = myyotubename;
myyotubename="krish@122"

console.log(myname) // siddhant@!23
console.log(myyotubename) // krish@122

let user = {
  Email: "userone",
  upi: "1234567890xxxxx"
}

let anotheruser = user;
user.Email = "krish@12345678"
console.log(user.Email)// krish@12345678
console.log(anotheruser)// krish@12345678



