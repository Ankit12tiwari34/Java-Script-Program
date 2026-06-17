


// const student = {
//     fullname: "Ankit tiwari",
//     marks: 94.4,
//     printmarks: function () {
//         console.log("marks = ",this.marks); // student.marks
//     },
// };


// const employebe = {
//     calctax() {
//         console.log("tax rate is 10%");
//     },
// };

// const karanarjun2 = {
//     salary: 50000,
//         calctax() {
//         console.log("tax rate is 20%");
//     },
// };

// karanarjun.__proto__ = employebe;


///// classes in js.

// class toyotacar {
//     constructor(brand, milage) {
//     console.log("creating new object");
//     this.brand = brand;
//     this.milage = milage;
//     }
//     start() {
//     console.log("start")
//     }
//     stop() {
//         console.log("stop");
//     }
// }

// let fortuner = new toyotacar("fortuner", 10);
// console.log(fortuner);
// let lexus = new toyotacar("lexus", 12);
// console.log(lexus);



//// inheritance

// class parent {
//     hello(){
//         console.log("hello");
//     }
// }

// class child extends parent {}
// let obj = new child();


// class person {
//     eat() {
//     console.log("eat")
// }

// sleep(){
//     console.log("sleep");

// class engineer extends person {
//     work(){
//         console.log("solve problems, build something");
//     }
// }
// }
// }

// let ankitobj = new enginner;




// let data = "secret information";


// class user {
//     constructor (name, email){
//         this.name = name;
//         this.email = email;
//     }

//     viewdata(){
//         console.log("data = ", data);
//     }
// }

// let student1 = new user ("ankit","@abcemail.com");
// let student2 = new user("pranjal", "pranjal@gmail.com");

// let teacher1 = new user("dean", "dean@college.com");


//////erroe handling

// let a = 5;
// let b = 10;

// console.log("a=", a);
// console.log("b=", b);
// console.log("a+b", a + b);
// try{
//     console.log("a+b", a + c); 
// } catch(err){
//    console.log(err);
// }


// console.log("a+b", a + b);
// console.log("a+b", a + b);
// console.log("a+b", a + b);
// console.log("a+b", a + b);
// console.log("a+b", a + b);




///// synchronous and asynchronous
// console.log("one");
// console.log("two");

// setTimeout(() => {
//     console.log("hello pranjal");
// }, 4000);

// console.log("three");
// console.log("four");

////callback
// function sum(a, b) {
//     console.log(a+b);
// }

// function calculator(a, b, sumcallback) {
//      sumcallback(a, b);
// }

// calculator(1, 2, sum);



//// nesting
// let age = 19;
// if (age>= 18){
//     if (age>=60) {
//         console.log("senior");
//     }   else{
//         console.log("middle");
//     }
// }  else {
//     console.log("child");
// }


//// promise

// let promise = new promise((resolve, reject) => {
//     console.log("i am a promise");
//     resolve(123);
//     reject("some error");
// });

// function getdata(dataid, getnextdata){
//     return new promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data", dataid);
//             resolve("success");
//             if (getnextdata) {
//                getnextdata();
//             }
//         },5000);        
//     });
// }


//// callbach hell

// function getdata(dataid, getnextdata){
//     //2s
//     setTimeout(()=> {
//     console.log("data",dataid);
//     if(getnextdata){
//      getnextdata();   
//     }
//     },2000);
// }

// getdata(1, ()=> {
//    getdata(2, () => {
//     getdata(3, () =>{
//         getdata(4);
//     });
//    });
// });




///// uses of promise.then and promise.catch
// const getpromise = () => {
//     return new Promise((resolve, reject) => {
//         console.log("i am a promise");
//         resolve("success");
//     });
// };

// let promise = getpromise();
// promise.then((res) => {
//     console.log("promise fullfilled",res);
// });

// promise.catch((err) => {
//     console.log("rejected",err);
// });




// function asyncfunc() {
//     return new promise1 ((resolve, reject) => {
//         setTimeout(()  =>{
//             console.log("some data1")
//             resolve("success");
//         }, 4000);
//     });
// };


// console.log("fetching data1");
// let p1 = asyncfunc();
// p1.then((res) => {
//     console.log(res);
// });







