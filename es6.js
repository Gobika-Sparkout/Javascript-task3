let name = "John";
console.log(`Hello ${name}`);

let names="Anu";
let age=22;
const greet= () => {
    return `hello my name is ${names} , and I am ${age} years old `;
}
console.log(greet());

let price=50;
let tax=0.1;
const total= `the total amount is ${price + price * tax}`;
console.log(total);

let prices=100;
let discount=20;
let message;
if( prices > 100){
    message=`your price is ${prices} , you get an discount of ${discount}`;
}
else{
    message=`your price is ${prices}. No discount for you`;
}
console.log(message);

//Destructing: way of extract value from array or object and assign them to variable in a shorter and cleaner way.
let number=[1,2,3];
let [a,b,c]=number;
console.log(a,b,c);

let person={ name:"Abi", age:22}
console.log(person.name);

//instead of
let persons={nme:"Abi", year:22};
    let { nme, year}=persons;
    console.log(nme,year);

//creating an array
let fruits=['Apple','banana','cherry'];
let [first, second , third]=fruits;
console.log(first,second,third);
fruits.push('strawberry');  //push 
console.log(fruits);
let newfruits=('pineapple');  
console.log(newfruits,second);

//spread operation:expand an array or object individually and denoted by (...)
let no=[1,2,3,4];
let newno=[...no,5,6];      //spreads old array into new array
console.log(newno);

let obj={n:"Banu",a:21,gender:"f"};
let obj1={...obj,city:"cbe"};
console.log(obj1);

//rest operation:collect multipe items into an single array
let [one ,...rest]=[10,20,12,14,2,7];
console.log(one);
console.log(...rest);

function greeting(firstfriend,...otherfriend){
    console.log(`firstfriend: ${firstfriend}`);
    console.log(`otherfriend: ${otherfriend}`);
}
greeting('Alice','Bob','Charlis','David');