

// console.log("hello ankit!");
// window.console.log("hello2")
// let a = 10;
// console.log(a);
// alert("ankit");

// console.dir(Document);

// console.dir(document.body.childNodes[1]);

//document.body.childNodes[2].innerText = "tiwari ji";

//  let heading = document.getElementById("heading");
//  console.dir(heading);


// let headind = document.getElementsByClassName("heading");
// console.dir(headind);
// console.log(headind);


// let parahs = document.getElementsByTagName("p");
// console.dir(parahs);



//// quary selectors

// let elements = document.querySelector("p");
// console.dir(elements); ///  1st element


// let allelements = document.querySelectorAll("p");
// console.dir(allelements);  //// all element




/*q1 create a h2 heading element with text - "hello
javascript". append "from ankit tiwari"
to this text using js.*/

// let h2 = document.querySelector('h2');

// console.dir(h2.innerText);

// h2.innerText = h2.innerText + " from ankit tiwari";




// let divs = document.querySelectorAll(".box");

// let idx = 1;
// for (div of divs){
//     div.innerText = `new unique value ${idx}`;
//     idx++;
// }
// // change value



// let div = document.querySelector("div");
// console.log(div);

// let id = div.getAttribute("id");
// console.log(id)


//// insert element


// let newBtn = document.createElement("button");
// newBtn.innerText = "click me";
// console.log(newBtn);



// ////append methoed
// let div = document.querySelector("div");
// //div.append(newBtn);
// //div.prepend(newBtn);
// //div.before(newBtn);
// div.after(newBtn);



//// after new heading
// let newheading = document.createElement("h1");
// newheading.innerHTML = "<i> hi, i am new!</i>";


// document.querySelector("body").prepend(newheading);


// let para = document.querySelector("p");
// para.remove();



// let newBtn = document.createElement("button");
// newBtn.innerText = "click me!";

// newBtn.style.color = "white";
// newBtn.style.backgroundColor = "red";

// document.querySelector("body").prepend(newBtn);


// let modeBtn = document.querySelector("#mode");

// modeBtn.addEventListener("click", () => {
//     console.log("you are trying to change mode");
// });