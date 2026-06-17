
// function myFunction(msg){
//     // parameter  -> input
//     console.log(msg);
// }

// myFunction("hello world");// argument -> actual value




///// function sum -> 2 numbers, sum
// function sum(a, b){
//     console.log("sum is a + b =", a + b);
// }

// sum(2, 15);
// sum(555, 15);
// sum(189, 15);
// sum(485, 55);
// sum(2, 155);



/////// multiplication function
// function mul (a,b) {
//     return a*b;
// }


//// arrow function
// const arrowmul = (a,b) => {
//     return a*b;
// };



/* create a function using the "function" keyword
that takes a string as an argument &
returns the number of vowel in the string.*/

// function countvowels(str) {
//     let count = 0;
//     for (const char of str) {
//         if (char === "a" || char === "e" || char === "i" || char === "o" || char ==="u") {
//             count++;
//         }

//     }
//     console.log(count);
// }



// const countvow = (str) => {
//     let count = 0;
//     for (const char of str) {
//         if (char === "a" || char === "e" || char === "i" || char === "o" || char ==="u") {
//             count++;
//         }

//     }
//     console.log(count);
// }



// for each loop
// let arr = [1, 2, 3, 4, 5, 6, 7];

// arr.forEach(function printval(val){
//     console.log(val);
// });


//// arrow method
// let arr = ["ankit tiwari", "nitin", "pranjal", "neha"];

// arr.forEach((val, idx, arr) => {
//     console.log(val.toUpperCase(), idx, arr);
// });



//// square a number
// let nums = [1, 2, 3, , 5, 6];

// nums.forEach((num) => {
//     console.log(num * num); //num**2
// });



///// //using map function
// let nums = [67, 52, 64];

// let newarr = nums.map((val) => {
//     return val * 2;
// });

// console.log(newarr);



////filter method

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// let evenarr = arr.filter((val) => {
//     return val % 2 === 0; // !== odd numbers
// });

// console.log(evenarr);



////  reduce method
// let arr = [1, 2, 3, 4, 5, 6, 7, 8];
// const output = arr.reduce((res,val) => {
//     return res + val;
// });

// console.log(output);




//// find the largest element in the array

// let arr = [1, 2, 3, 58, 5, 6, 7, 8];
// const output = arr.reduce((res,val) => {
//     return res > val ? res : val;  // small <
// });

// console.log(output);





///// we are given array of marks of student filter out the marks of the student yhat scored 900+.
// let marks = [97, 64, 32, 49, 99, 96, 105];

// let topper = marks.filter((val) =>{
//     return val > 90;
// })

// console.log(topper);

