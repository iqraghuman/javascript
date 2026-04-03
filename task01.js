// Print all elements of an array using for loop.
                // Print only even numbers from [1,2,3,4,5,6]//
let arr = [1, 2, 3, 4, 5, 6];

for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
        console.log(arr[i]);
    }
}
                // Find the sum of all numbers in an array//
//let sum = 0;

//for (let i = 0; i < arr.length; i++) {
    //sum += arr[i];
//}

//console.log(sum);
                // Find the largest number in an array.
//let arr = [1, 2, 3, 4, 5, 6];
//let largest = arr[0];

//for (let i = 1; i < arr.length; i++) {
    //if (arr[i] > largest) {
        //largest = arr[i];
    //}
//}

//console.log(largest);

                // Store first fruit in variable firstFruit.
//let fruits = ["apple", "banana", "mango","orange"];

//let firstFruit = fruits[0];

//console.log(firstFruit);
                   // Store second fruit in variable secondFruit.
         

//let secondFruit = fruits[1];

//console.log(secondFruit);          
// Store remaining fruits in otherFruits.

//let [firstFruit, secondFruit, ...otherFruits] = fruits;

//console.log(otherFruits);
                  // Skip the second element using destructuring.

//let [firstFruit0, , thirdFruit, fourthFruit] = fruits;

//console.log(firstFruit);
//console.log(thirdFruit);
//console.log(fourthFruit);
                  // Difference between:
                  // arr2 = arr1
                  // arr2 = [...arr1]
                  //1. arr2 = arr1
//let arr1 = [1, 2, 3];
//let arr2 = arr1;

//arr2.push(4);

//console.log(arr1); // [1, 2, 3, 4]
//console.log(arr2); // [1, 2, 3, 4]

//👉 Isme reference copy hoti hai
//➡️ Dono variables same array ko point karte hain
//➡️ Ek me change karo to dusre me bhi reflect hota hai

//🔹 2. arr2 = [...arr1]
//let arr1 = [1, 2, 3];
//let arr2 = [...arr1];

//arr2.push(4);

//console.log(arr1); // [1, 2, 3]
//console.log(arr2); // [1, 2, 3, 4]

// Why spread operator is shallow copy?
// Can we use spread in nested arrays safely?
// Why should we use const for arrays?