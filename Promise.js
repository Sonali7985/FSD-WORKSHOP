const promise = new Promise((resolve,reject)=>{
    let success =true;
    if (success){
        resolve("operation successfull");
    }
    else{
        reject("operation failed");
    }
}); 
Promise.then(result =>{
    console.log(result)
})
.catch(error=>{
    console.log(error);
});
// promise.then(result=>{
//     console.log(result)
// })
// .catch(error=>{
//     console.log(error);
// });