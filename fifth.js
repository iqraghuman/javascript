                       ///01 asynchronuos behavior///

 //console.log("Start")
// setTimeout(() => {
    // console.log("Inside setTimeout")
// }, 6000);
//setTimeout(() => {
    // console.log("Inside setTimeout with 7000ms")
// }, 7000);
//console.log("End")

                       ///02 javascript promise(task successful)///
 //let promiseExample = new Promise((resolve, reject) => {
    //let success = true;
  // if (success) {
        // resolve("Promise resolved successfully")
    // } else {
        // reject("Promise rejected")
    // }
 //})

 //promiseExample.then((message) => {
    // console.log(message)
 //}).catch((error) => {
     //console.log(error)
 //})

 //console.log(promiseExample);

                        ///03 javascript promise(task failed)///
//let promise = new Promise((resolve, reject) => {
    //let success = false;
   //if (success) {
        // resolve("Promise resolved successfully")
    // } else {
        // reject("Promise rejected")
    // }
// })

 //promise.then((message) => {
    // console.log(message)
// }).catch((error) => {
     //console.log(error)
 //})

// console.log(promise);
                                ///04 async/await + Promise + delay (wait) ///
 function delay() {
     return new Promise((resolve) => {
        setTimeout(() => {
             resolve();
         }, 2000);
     });
 }
 async function run() {

     console.log("Start");

     await delay();

     console.log("After database connect");

 }

 run();

                         ///05 asynch javascript fetch api data///
//async function getData() {
   // console.log("Start");

   // let response = await fetch("https://jsonplaceholder.typicode.com/posts?Dolittle");


   // let data = await response.json();

   // console.log(data);
    //console.log("end");
//}

//getData();

