// console.log("java");
// setTimeout(() => {
//     console.log("after time out");
// }, 3000);
// console.log("Finished");
// let count=1;
// let timer=setInterval(()=>{
//     console.log(count);
//     count++;
//     if(count==6){
//         clearInterval(timer);
//     }
// },1000);
// exception handling
        //  =>try catch 
        try{
            let a=10;
            console.log(a);
                console.log(b);
        }
        catch(error){
            console.log("error occured");
            console.log(error.message);
        }
// custom error
        function checkAge(age){
            if(age<18){
                throw new error("Not eligible");
            }
            console.log("Eligible");
        }
        try{
            checkAge(15);
        }
        catch(error){
            console.log(error.message);
        }