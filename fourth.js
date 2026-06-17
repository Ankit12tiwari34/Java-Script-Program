

// arrays in javascript
// let marks = [85, 54 , 78 , 92 ,67];
// console.log(marks);
// console.log(marks.legth);



// human = ["nitin", 24, 5.9, true];
// console.log(human);



// let heroes = ["ironman", "spiderman", "thor", "hulk", "spiderman"];

// for (let i = 0; i< heroes.length; i++){
//     console.log(heroes[i]);
// }


// let cities = ["delhi", "mumbai", "kolkata", "chennai"];

// for (let city of cities){
//     console.log(city.toUpperCase());
// }




// q for a given array of marks of student -> [85, 97, 44, 37, 76, 60]  find the average marks of the entire class.


// let marks = [85, 97, 44, 37, 76, 60];
// let sum = 0;
// for(let val of marks){
//     sum += val;
// }
// console.log(sum);



/* for a given array with
 of 5 items -> [250 , 140 ,190, 900, 50] all
 items have an offer of 10% off on item
 change the array to store final price after
 applying offer.*/

// let item = [250,140, 190, 900, 50];

// let ind = 0;

// for (let val of item){
//     console.log(`value at the index ${ind} = ${val}`);
//     let offer = val / 10;
//     item[ind] = item[ind] - offer;
//     console.log(`value after offer = ${item[ind]}`);
//    ind++;
// }


//let fruits = ["apple", "banana", "grapes", "mango", "orange"];
// fruits.push("kivi", "pineapple");
// console.log(fruits);
// fruits.pop();
// console.log(fruits); // removes last element




// let fruits = ["apple", "banana", "grapes", "mango", "orange"];
// console.log(fruits);
// console.log(fruits.toString());  // array convert to string


// let boy = ["ankit", "nitin"];
// let girl = ["neha", "priya"];
// let friends = boy.concat(girl);
// console.log(friends);


//  let boy = ["ankit", "nitin"];
//  let val = boy.unshift("rohit");
//  let val = boy.shift();
//  console.log(val);


// remove elements from array using splice()
// let array = [1, 2, 3, 4, 5, 6, 7];
// array.splice(2, 2, 101, 102);

// add elements
// array.splice(2, 0, 101, 102);

// delete elements
// array.splice(3, 1);

// replace elements
// array.splice(2, 1, 101);




// let company = ["bloombring","google","facebook","amazon","ibn","uber"];

// company.splice(5, 1, "ola");
company.push("apple");


