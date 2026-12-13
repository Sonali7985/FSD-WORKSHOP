// const person={
//     name:"Sonali",
//     age:19,
//     greet:function(){
//         console.log(`Hello, my name is ${person.name} and I am ${person.age} years old.`);
//     }
// };
// person.greet();
// person.name="Riya";
// person.age=20;
// person.greet();
// const person={
//     name:"Sonali",
//     age:19,
//     greet:function(){
//         console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
//     }
// };
// person.greet();
// person.name="Riya";
// person.age=20;
// person.greet();

// const person={
//     name:"Sonali",
//     age:19,
//     greet:function(){
//         console.log(`Hello, my name is ${person.name} and I am ${person.age} years old.`);
//     }
// };
// console.log(this);
// node pr global and browser pr window object hota h

// const person={
//     name:"Sonali",
//     age:19,
//     greet:function(){
//         console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
//     }
// };
// console.log(this);
// person.greet();
// function one(){
//     console.log(this);
// }
// one();
// function one(){
//     let user="Sonali";
//     console.log(this.user);
// }
// one();
// value of this depends on how the function is called. In a regular function, this refers to the global object (window in browsers, global in Node.js). In strict mode, this will be undefined. In an object method, this refers to the object that owns the method.   
// console.log(this===window);
//  fumction context: In JavaScript, the value of this is determined by how a function is called. It can refer to different objects depending on the context in which it is used. Here are some key points about the value of this:
// function outer(){
//     "use strict";
//     console.log(this===undefined);
//     function inner(){
//         console.log(this===undefined);
//     }
//     inner();
// }
// outer();
// method calls
// const person={
//     name:"Sonali",
//     age:19,
//     greet:function(){
//         return this.name;
//     }
// };
// console.log(person.greet());
// const person={
//     name:"Sonali",
//     age:19,
//     greet:function(){
//         return this.name;
//     }
// };
// let p1=person.greet;
// console.log(p1());
// use bind() method to bind the context of this to the person object
// const person={
//     name:"Sonali",
//     age:19,
//     greet:function(){
//         return this.name;
//     }
// };
// let p1=person.greet.bind(person);
// console.log(p1());
const person={
    name:"Sonali",
    age:19,
    greet:function(){
        return this.name;
    }
};
const student={
    name:"Riya",
    age:20
};
let p1=person.greet.bind(student);
console.log(p1());
// const promise = new Promise((resolve,reject)=>{
