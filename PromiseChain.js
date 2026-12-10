// function step1(){
//     return Promise.resolve(10);
// }
// step1().then(result=>{
//     console.log("step 1",result);
// //  try block where we work 
// return result+10;

// }).then(result=>{
//     console.log("step 2",result);
//     return result+10;
// }).then(result=>{
//     console.log("step 3",result);
//     // return result +10;    
//     // ( final ) ya last promise pr return nhi krte hai
// }).catch(error=>{
//     console.log("error",error);

// });
function step1(){
    return Promise.resolve(10);
}
step1().then(result=>{
    console.log("step 1",result);
//  try block where we work 
return result+10;

}).then(result=>{
    console.log("step 2",result);
    return result+10;
}).then(result=>{
    console.log("step 3",result);
    return result +10;    
    // ( final ) ya last promise pr return nhi krte hai
}).then(result=>{
    console.log("step 4",result);

}).catch(error=>{
    console.log("error",error);

});