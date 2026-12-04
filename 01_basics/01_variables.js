const accountId = 14435;
 

// var - it is used for reassignned value .[it works only function-scoped and not use block of code ]
// let -it is used for the block of scope-code
// const - it is used for the block of code [donot reassigned value  ]

let accountemail="siddhantbhatnagar11@gmail.com";
var accountpassword="2233";
let accountcity="jaipur";
let accountstate;

// accountid=2  // not allowed

console.log(accountId);

accountemail="siddhant@123";
accountpassword="6678877";
accountcity = "sambhal";


// table - it is used to the data can arrange in tabular form 
console.table([{ accountId, accountpassword, accountemail, accountstate }]);

// o/p - accoundi- 1
// accountemail: "shjcnhnv b@dcd"


// var cannot redeclare the variable be use because of issue block scope and function scope .
