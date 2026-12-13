// FOR_OF


// let fruit=["apple","banana","mango","grapes"];
// for(const fruit of fruits){
//     console.log(fruit);
// }
// // FOR_IN
// let student={
//     name:"sonali",
//     age:19,
//     city:"gorakhpur"
// };
// for(let key in student){
//     console.log(key+ ": " + student[key]);
// }
// ARRAY DEinstructuring
// let marks=[80,90,99];
// let [java,python,cpp]=marks;
// console.log(java);
// console.log(python);
// console.log(cpp);
// OBJECT DEinstructuring
// let employee={
//     id:101,
//     name:"sonali",
//     salary:200000
// };
// let {id,name,salary}=employee;
// console.log(id);
// console.log(name);
// console.log(salary);
// spread operator
// let arr1=[10,20,30];
// let arr2=[40,50,60];
// let arr3=[...arr1,...arr2];
// console.log(arr3);
// // spread operator in object
// let obj1={
//     name:"sonali",
//     age:19
// };
// let obj2={
//     ...obj1,
//     city:"gorakhpur",
//     country:"india"
// };
// console.log(obj2);
// rest operator(...) multiple argument pr single operator use kr skte hai
// function sum(...numbers){
//     let total=0;
//     for(let n of numbers){
//         total+=n;
//     }
//     return total;
// }
// console.log(sum(10,20,30,40,50));
// arrow function

const square=number=>number*number;
console.log(square(5));
const add=(a,b)=>a+b;
console.log(add(10,20));
//default parameter
function greet(name="Sonali"){
    console.log("Hello, "+name);
}
greet();
greet("Vivek");
// call back function
function display(result){
    console.log("Result: "+result);
}
function calculate(a,b,callback){
    
    callback(a+b);


}
calculate(10,20,display);
// promise
const promise = new Promise((resolve,reject)=>{
    let success =true;
    if(success){
        resolve("Operation successful!");
    }else{
        reject("Operation failed!");
    }
});
// Fetch API