//Async: A program can starts a task and move on to the next task doesn't wait for the first task to complete.
console.log("start");
setTimeout(() =>{
    console.log("it delay 1-second to print ")
},1000);
console.log("end");

//callback:A function that is passed as an argument to another function and is executed later
function greet(name, callback){
    setTimeout(() => {
        console.log(`hi  ${name}`);
    callback();
},2000);
}
function saybye(){
    console.log("Goodbye!");
}
greet("john",saybye);

function person(age){
    setTimeout(() => {
        console.log("your age is " + age, "it delay 3-sec to print");
      }, 3000);
}
person(22);

//promises:represents a task that will be finished in future, either successfully or error.
let mypromises= new Promise((resolve,reject) => {
    let message=true;
   setTimeout(() => {
     if(message){
        resolve("Task completed");
    }else{
        reject("Error!");
    }
},4000)
});  
mypromises.then(result => console.log(result))
.catch(error => console.log(error));

//another way
function checkuserlogin(loggedin){
    return new Promise((resolve,reject) => {
        setTimeout(() =>{
            if(loggedin){
                resolve("Welcome!");
            }
            else{
                reject("Please,login");
            }
        },5000)
    });
}
checkuserlogin(true).then(message => console.log(message))
.catch(error => console.log(error));