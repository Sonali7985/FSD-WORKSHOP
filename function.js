// function name() {
//     console.log("Hello, World!");

//     let a = 10;
//     let b = 20.00;

//     let c = a * b;
//     console.log(c);

//     let d = a / b;
//     console.log(d);
// }

// // name();
// // const mod=(dividend,divisor)=>((dividend%divisor)/divisor)
// // variable name.shift();

// // function add(a,b){
// //     return a+b;
// // }
// console.log(add(10,20));
// // arrow function
// // const add1=(a,b)=>a+b;
// const add1=(a,b)=>{
//     return a+b;
// }
// console.log(add1(30,20));
// // array function
// let s=["sonali","vivek","harshita"];
// s.push("amit");
// console.log(s);
// s.pop();
// console.log(s);
// let n={
//     name:"sonali",
//     age:22
// };
// console.log(n);

// let studentName = "Sonali";

// console.log(studentName.length);
// console.log(studentName.toUpperCase());
// console.log(studentName.toLowerCase());

// console.log(studentName[0]);
// console.log(studentName[2]);
// console.log(first + " " + last);
// s.unshift("20");
// console.log(s);
  



// n.push("10");
// console.log(n.indexOf("10") );
// console.log(n.lastIndexOf("20") );  
// console.log(name);
// var name="sonam";
// console.log(age);
// let age=14;// (Refrence error aa rahi hai kyu kii let ek tempraral dead zone me hai)
//The period btw entering a scope and initilaziation a let and const is callled temporaral dead zone(tdz).
// {
    //tdz start
//     let x=10;
//     //tdz end
//     console.log(x);
// }

//Closures
// jo inner function hoga wo outer function ke sabhi variable ko yaad rkhnega even if outer function is finishedd

// function outer(){
//     let counter=0;
//     function inner(){
//         //inner () remembers counter
//         counter++;
//         console.log("counter",counter);
//     }
//     return inner;
// }
// let increment=outer();
// increment();

//Higher order functions
//ek function jo dusre function ko arguments ke tarah use karte hai aur return karte hai function is called hiigher order function

// function calculate(a,b,operation){
//     return operation(a,b);
// }
// function add(x,y){
//     return x+y;
// }
function add(a, b) {
    return a + b;
}

console.log(add(5, 3));
// function calculate(a, b, operation) {
//     return operation(a, b);
// }