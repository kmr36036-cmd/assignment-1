//                      1

// let x = Number ("123") ;
// let r = 7;
// console.log(x+r) ;

//                       2

// let r=0
// if(!r==0){
// console.log(invalid);
// }
// else{
//     console.log( "invalid");

//                   3

// for(let number1=1;number1<=10;number1++){
// if(number%2==0){
// console.log(number1)
// }
// }
//                   4
   

// let array=[1,2,3,4,5]
// array.filter((number3)=>{
//     if(number%2==0){
//         console.log(number3)
//}
//})



// }
//                      5

// let w=[1,2,3,4,5]
// w.filter((number)=>{
//     if(number%2==0){
//         console.log(number)
//     }
// })
//                        6
// let day =2
// switch(day){
//     case 1:
//         console.log("sunday")
//       break    


//     case 2:
//         console.log("monday")
//       break    


//     case 3:
//         console.log("tuesday")
//       break    


//     case 4:
//         console.log("wednsday")
//       break    


//     case 5:
//         console.log("thrusday")
//       break    


//     case 6:
//         console.log("friday")
//       break    


//     case 7:
//         console.log("saturday")
//       break    


//            7
//  function go(a1,a2){
//  return [...a1,...a2]
//  }
//  console.log(go([1,2,3],[4,5,6]));


//                 8


// function w(Number){
//   if(Number % 3 === 0 && Number % 5 === 0){
//     console.log("ok")
//   }
//   else{
//     console.log("error")
//   }
// }
// w(15)

//                  9


// const gh=(Number)=>{
//   return Number**2
// }
// console.log(gh(5))
//                   10
// function f({name,age}){
//         console.log(`${name} is ${age} years old`)

       
// }
// f({name:"omar",age:20})


//                   11

// function ok(...numbers){
//     let o= 0 
//     for(let start=0 ;start<numbers.length;start++){
//         o+=numbers[start]
//     }
//     return o
    
    
// }
// console.log(ok( 1,2,3 ));


//                      12
// setInterval(function(){
//      console.log("sccuess")   
// },8000)

        //               13

// function t(good){
// let j= good[0]
// for(let h=0;h<=good.length;h++){
//   if(good[h]>j){
//         j=good[h]
//   }      
// }
// return j
// }
// console.log(t([1,2,3,4]))



//                     14

// function y(m){
//   return Object.keys(m)
// }
// let k={
//         name:"khaled",
//         age:46
// }
//  console.log(y(k));



//                 15

// function l(g){
//    return g.split(" ")
   
   
// }
// console.log(l("hi world omar"))





//                     1
// [1,2,3].forEach(n => console.log(n)); // forEach
// for (const n of [1,2,3]) console.log(n); // for...of

                //        2
 // Hoisting: var/let/const في TDZ

// console.log(a); // undefined (var)  
// console.log(b); //  ReferenceError (let)
    //             X
// var a = 5;
// let b = 10;
//                 //     3

//  console.log(5 == "5", 5 === "5"); // true false
        //                4
// (async()=>{try{await Promise.reject("Oops")}catch(e){console.log("Error:",e)}})();

//                           5

// let num = Number("123"); // 123