import React from "react";
// let a=5;
// switch(a){
//     case 1:
//         console.log('Monday');
//         break;
//      case 2:
//         console.log('Tuesday');
//         break;
//      case 3:
//         console.log('Wednesday');
//         break;
//      case 4:
//         console.log('Thurday');
//         break;
//      case 5:
//         console.log('Friday');
//         break;
//      case 6:
//         console.log('Saturday');
//         break;
//      case 7:
//         console.log('Sunday');
//         break;
// }




let a=30;
let a1=parseInt(a);
let b=30;
let b1=parseInt(b);
let c=a1+b1;
if(c>50){
    let d=4;
    switch(d){
    case 1:
        console.log('Monday');
        break;
     case 2:
        console.log('Tuesday');
        break;
     case 3:
        console.log('Wednesday');
        break;
     case 4:
        console.log('Thurday');
        break;
     case 5:
        console.log('Friday');
        break;
     case 6:
        console.log('Saturday');
        break;
     case 7:
        console.log('Sunday');
        break;
    
    }
}else{
    console.log("Default");
}

var v=1;
function add(v,welcome){
    console.log("Velin");
}
add(v,welcome());


function welcome(){
    console.log("Welcome");
}


function greet(name,callback){
    console.log("Hello"+name);
    callback();
}
function saybye(){
    console.log("Good Bye");
}

greet("Velin",saybye)
function Day4(){
    
}
export default add;